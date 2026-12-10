import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardList,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Settings,
  ShieldAlert,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useGym } from '../context/GymContext';
import {
  ContactMessage,
  GymSettings,
  MembershipEnquiry,
  MembershipPlan,
  TrialBooking,
} from '../types/gym';
import { SeoHead } from '../components/SeoHead';

type AdminTab = 'overview' | 'trials' | 'enquiries' | 'messages' | 'settings';

interface AdminStats {
  totalEnquiries: number;
  totalTrials: number;
  pendingTrials: number;
  approvedTrials: number;
  unreadMessages: number;
  newMembershipEnquiries: number;
}

export function AdminDashboardPage() {
  const { user, profile, loading: authLoading, getIdToken, signInWithGoogle, logout } = useAuth();
  const { refreshData } = useGym();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [stats, setStats] = useState<AdminStats>({
    totalEnquiries: 0,
    totalTrials: 0,
    pendingTrials: 0,
    approvedTrials: 0,
    unreadMessages: 0,
    newMembershipEnquiries: 0,
  });
  const [trials, setTrials] = useState<TrialBooking[]>([]);
  const [enquiries, setEnquiries] = useState<MembershipEnquiry[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [plansForm, setPlansForm] = useState<MembershipPlan[]>([]);
  const [settingsForm, setSettingsForm] = useState<GymSettings | null>(null);

  const [trialFilter, setTrialFilter] = useState<'all' | 'pending' | 'approved' | 'rejected' | 'completed'>('all');
  const [selectedTrial, setSelectedTrial] = useState<TrialBooking | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [savingId, setSavingId] = useState<number | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const fetchAdminData = useCallback(async () => {
    if (!user || profile?.role !== 'admin') {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const token = await getIdToken();
      const res = await fetch('/api/admin/overview', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not load dashboard data.');
      }
      setStats(data.stats);
      setTrials(data.trials || []);
      setEnquiries(data.enquiries || []);
      setMessages(data.messages || []);
      setPlansForm(data.plans || []);
      if (data.settings) setSettingsForm(data.settings);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load admin records.');
    } finally {
      setLoading(false);
    }
  }, [user, profile?.role, getIdToken]);

  useEffect(() => {
    if (!authLoading) {
      void fetchAdminData();
    }
  }, [authLoading, fetchAdminData]);

  const handleTrialStatus = async (
    id: number,
    status: TrialBooking['status'],
    adminNotes?: string
  ) => {
    setSavingId(id);
    try {
      const token = await getIdToken();
      const res = await fetch(`/api/admin/trial-bookings/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status, adminNotes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed.');

      const updated: TrialBooking = data.booking;
      setTrials((prev) => prev.map((t) => (t.id === id ? updated : t)));
      if (selectedTrial?.id === id) setSelectedTrial(updated);
      setStats((prev) => {
        const nextTrials = trials.map((t) => (t.id === id ? updated : t));
        return {
          ...prev,
          pendingTrials: nextTrials.filter((t) => t.status === 'pending').length,
          approvedTrials: nextTrials.filter((t) => t.status === 'approved').length,
        };
      });
      showToast(`Trial booking #${id} marked as ${status}.`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not update booking.');
    } finally {
      setSavingId(null);
    }
  };

  const handleEnquiryStatus = async (id: number, status: MembershipEnquiry['status']) => {
    setSavingId(id);
    try {
      const token = await getIdToken();
      const res = await fetch(`/api/admin/membership-enquiries/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed.');

      setEnquiries((prev) => prev.map((e) => (e.id === id ? data.enquiry : e)));
      showToast(`Membership enquiry #${id} updated to ${status}.`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not update enquiry.');
    } finally {
      setSavingId(null);
    }
  };

  const handleToggleMessageRead = async (id: number, isRead: boolean) => {
    setSavingId(id);
    try {
      const token = await getIdToken();
      const res = await fetch(`/api/admin/contact-messages/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isRead }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed.');
      setMessages((prev) => prev.map((m) => (m.id === id ? data.message : m)));
      showToast(isRead ? 'Message marked as read.' : 'Message marked as unread.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not update message.');
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsForm || savingSettings) return;
    setSavingSettings(true);
    setError(null);
    try {
      const token = await getIdToken();
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...settingsForm,
          planUpdates: plansForm.map((p) => ({
            id: p.id,
            monthlyPriceInr: p.monthlyPriceInr,
            yearlyPriceInr: p.yearlyPriceInr,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save settings.');

      setSettingsForm(data.settings);
      setPlansForm(data.plans);
      await refreshData();
      showToast('Website settings and membership pricing saved.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not save settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  // Gate 1: Auth loading
  if (authLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#09090B]">
        <div className="flex items-center gap-3 text-sm text-zinc-400">
          <Loader2 className="w-5 h-5 animate-spin text-orange-500" aria-hidden="true" />
          <span>Verifying administrator session...</span>
        </div>
      </div>
    );
  }

  // Gate 2: Not signed in
  if (!user) {
    return (
      <>
        <SeoHead title="Admin Login Required — Iron House Fitness" description="Sign in to access the Iron House Fitness admin dashboard." />
        <div className="min-h-[70vh] flex items-center justify-center bg-[#09090B] px-4 py-16">
          <div className="max-w-md w-full bg-[#111114] border border-zinc-800 rounded-lg p-8 text-center space-y-5">
            <ShieldAlert className="w-10 h-10 text-orange-500 mx-auto" aria-hidden="true" />
            <h1 className="font-display text-3xl font-extrabold uppercase text-white">
              Administrator Sign-In Required
            </h1>
            <p className="text-sm text-zinc-400">
              Sign in with an authorized administrator Google account to access customer enquiries, trial bookings, and gym settings.
            </p>
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="w-full px-5 py-3 bg-orange-500 hover:bg-orange-400 text-zinc-950 font-bold text-sm uppercase tracking-wide rounded-md transition-colors"
            >
              Sign In With Google
            </button>
          </div>
        </div>
      </>
    );
  }

  // Gate 3: Signed in, not admin
  if (profile?.role !== 'admin') {
    return (
      <>
        <SeoHead title="Access Restricted — Iron House Fitness" description="Administrator privileges are required to view this dashboard." />
        <div className="min-h-[70vh] flex items-center justify-center bg-[#09090B] px-4 py-16">
          <div className="max-w-md w-full bg-[#111114] border border-zinc-800 rounded-lg p-8 text-center space-y-5">
            <ShieldAlert className="w-10 h-10 text-red-400 mx-auto" aria-hidden="true" />
            <h1 className="font-display text-3xl font-extrabold uppercase text-white">
              Access Restricted
            </h1>
            <p className="text-sm text-zinc-400">
              Signed in as <span className="text-zinc-200">{profile?.email || user.email}</span> (Role: {profile?.role || 'member'}). Administrator permission is required.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Link
                to="/"
                className="px-4 py-2.5 text-sm font-semibold border border-zinc-700 text-white rounded-md hover:bg-zinc-900"
              >
                Return Home
              </Link>
              <button
                type="button"
                onClick={() => void logout()}
                className="px-4 py-2.5 text-sm font-semibold bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-md hover:text-white"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  const filteredTrials =
    trialFilter === 'all' ? trials : trials.filter((t) => t.status === trialFilter);

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }>; count?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'trials', label: 'Trial Bookings', icon: CalendarClock, count: stats.pendingTrials },
    { id: 'enquiries', label: 'Membership Enquiries', icon: ClipboardList, count: stats.newMembershipEnquiries },
    { id: 'messages', label: 'Contact Messages', icon: MessageSquare, count: stats.unreadMessages },
    { id: 'settings', label: 'Website Settings', icon: Settings },
  ];

  return (
    <>
      <SeoHead
        title="Admin Dashboard — Iron House Fitness"
        description="Manage trial bookings, membership enquiries, contact messages, and gym settings."
      />

      <div className="min-h-[82vh] bg-[#09090B] flex flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 shrink-0 bg-[#0D0D10] border-b lg:border-b-0 lg:border-r border-zinc-800 p-4 lg:p-5 flex flex-col justify-between">
          <div>
            <div className="px-2 pb-4 mb-4 border-b border-zinc-800/80">
              <div className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                Admin Console
              </div>
              <div className="text-sm font-medium text-white truncate mt-1">{profile.email}</div>
            </div>

            <nav aria-label="Admin sections" className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-orange-500 text-zinc-950 font-semibold'
                        : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.count === 'number' && item.count > 0 && (
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          active ? 'text-zinc-950 font-bold' : 'text-orange-400'
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="hidden lg:block pt-4 mt-6 border-t border-zinc-800/80">
            <button
              type="button"
              onClick={() => void logout()}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-white rounded-md hover:bg-zinc-900 transition-colors"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Viewport */}
        <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-zinc-800/80">
            <div>
              <div className="text-xs text-zinc-500 mb-1">
                Admin / {navItems.find((n) => n.id === activeTab)?.label}
              </div>
              <h1 className="font-display text-3xl font-extrabold uppercase text-white tracking-tight">
                {navItems.find((n) => n.id === activeTab)?.label}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => void fetchAdminData()}
              disabled={loading}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold border border-zinc-700 hover:border-zinc-500 text-zinc-200 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              Refresh
            </button>
          </div>

          {toast && (
            <div
              role="status"
              className="mb-6 p-3.5 rounded-md bg-emerald-950/70 border border-emerald-700 flex items-center gap-2.5 text-sm text-emerald-200"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>{toast}</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-6 p-3.5 rounded-md bg-red-950/70 border border-red-800 flex items-center gap-2.5 text-sm text-red-200"
            >
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-28 rounded-lg bg-zinc-900/60 border border-zinc-800 animate-pulse" />
              ))}
            </div>
          ) : (
            <>
              {/* A. OVERVIEW */}
              {activeTab === 'overview' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    <div className="bg-[#111114] border border-zinc-800 rounded-lg p-5">
                      <div className="text-xs font-medium text-zinc-400 mb-2">Total Enquiries</div>
                      <div className="font-display text-4xl font-extrabold text-white tabular-nums">
                        {stats.totalEnquiries}
                      </div>
                      <div className="text-xs text-zinc-500 mt-1">Trials + Memberships + Messages</div>
                    </div>
                    <div className="bg-[#111114] border border-zinc-800 rounded-lg p-5">
                      <div className="text-xs font-medium text-zinc-400 mb-2">Total Trial Requests</div>
                      <div className="font-display text-4xl font-extrabold text-white tabular-nums">
                        {stats.totalTrials}
                      </div>
                      <div className="text-xs text-zinc-500 mt-1">All submitted trial forms</div>
                    </div>
                    <div className="bg-[#111114] border border-zinc-800 rounded-lg p-5">
                      <div className="text-xs font-medium text-amber-400 mb-2">Pending Requests</div>
                      <div className="font-display text-4xl font-extrabold text-amber-400 tabular-nums">
                        {stats.pendingTrials}
                      </div>
                      <div className="text-xs text-zinc-500 mt-1">Awaiting admin approval</div>
                    </div>
                    <div className="bg-[#111114] border border-zinc-800 rounded-lg p-5">
                      <div className="text-xs font-medium text-emerald-400 mb-2">Approved Requests</div>
                      <div className="font-display text-4xl font-extrabold text-emerald-400 tabular-nums">
                        {stats.approvedTrials}
                      </div>
                      <div className="text-xs text-zinc-500 mt-1">Confirmed trial sessions</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-[#111114] border border-zinc-800 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
                          Recent Trial Bookings
                        </h2>
                        <button
                          type="button"
                          onClick={() => setActiveTab('trials')}
                          className="text-xs text-orange-400 hover:text-orange-300"
                        >
                          View All
                        </button>
                      </div>
                      {trials.length === 0 ? (
                        <p className="text-sm text-zinc-500 py-6">No trial bookings yet.</p>
                      ) : (
                        <div className="divide-y divide-zinc-800/80">
                          {trials.slice(0, 5).map((t) => (
                            <div key={t.id} className="py-3 flex items-center justify-between gap-3">
                              <div className="min-w-0">
                                <div className="text-sm font-medium text-white truncate">{t.fullName}</div>
                                <div className="text-xs text-zinc-400 tabular-nums">
                                  {t.preferredDate} · {t.preferredTime}
                                </div>
                              </div>
                              <StatusLabel status={t.status} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="bg-[#111114] border border-zinc-800 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
                          Recent Membership Enquiries
                        </h2>
                        <button
                          type="button"
                          onClick={() => setActiveTab('enquiries')}
                          className="text-xs text-orange-400 hover:text-orange-300"
                        >
                          View All
                        </button>
                      </div>
                      {enquiries.length === 0 ? (
                        <p className="text-sm text-zinc-500 py-6">No membership enquiries yet.</p>
                      ) : (
                        <div className="divide-y divide-zinc-800/80">
                          {enquiries.slice(0, 5).map((e) => (
                            <div key={e.id} className="py-3 flex items-center justify-between gap-3">
                              <div className="min-w-0">
                                <div className="text-sm font-medium text-white truncate">{e.fullName}</div>
                                <div className="text-xs text-zinc-400">
                                  {e.planName} ({e.billingCycle})
                                </div>
                              </div>
                              <StatusLabel status={e.status} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* B. TRIAL BOOKINGS */}
              {activeTab === 'trials' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#141418] border border-zinc-800 rounded-lg w-fit">
                    {(['all', 'pending', 'approved', 'rejected', 'completed'] as const).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setTrialFilter(status)}
                        className={`px-3 py-1.5 text-xs font-semibold capitalize rounded-md transition-colors ${
                          trialFilter === status
                            ? 'bg-orange-500 text-zinc-950'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>

                  {filteredTrials.length === 0 ? (
                    <div className="p-10 text-center bg-[#111114] border border-zinc-800 rounded-lg text-sm text-zinc-400">
                      No trial bookings match this filter.
                    </div>
                  ) : (
                    <div className="bg-[#111114] border border-zinc-800 rounded-lg overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-zinc-800 text-xs uppercase tracking-wider text-zinc-400">
                            <th className="py-3.5 px-4 font-semibold">Applicant</th>
                            <th className="py-3.5 px-4 font-semibold">Preferred Slot</th>
                            <th className="py-3.5 px-4 font-semibold">Goal</th>
                            <th className="py-3.5 px-4 font-semibold">Status</th>
                            <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/80">
                          {filteredTrials.map((trial) => (
                            <tr key={trial.id} className="hover:bg-zinc-900/40">
                              <td className="py-3.5 px-4">
                                <div className="font-semibold text-white">{trial.fullName}</div>
                                <div className="text-xs text-zinc-400 tabular-nums">
                                  {trial.phone} · {trial.email}
                                </div>
                              </td>
                              <td className="py-3.5 px-4 tabular-nums text-zinc-300">
                                <div>{trial.preferredDate}</div>
                                <div className="text-xs text-zinc-500">{trial.preferredTime}</div>
                              </td>
                              <td className="py-3.5 px-4 text-zinc-300">{trial.fitnessGoal}</td>
                              <td className="py-3.5 px-4">
                                <StatusLabel status={trial.status} />
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <div className="inline-flex items-center gap-2">
                                  <button
                                    type="button"
                                    disabled={savingId === trial.id}
                                    onClick={() => void handleTrialStatus(trial.id, 'approved')}
                                    className="px-2.5 py-1.5 text-xs font-semibold bg-emerald-950/70 hover:bg-emerald-900 text-emerald-300 border border-emerald-800 rounded transition-colors"
                                  >
                                    Approve
                                  </button>
                                  <button
                                    type="button"
                                    disabled={savingId === trial.id}
                                    onClick={() => void handleTrialStatus(trial.id, 'rejected')}
                                    className="px-2.5 py-1.5 text-xs font-semibold bg-red-950/70 hover:bg-red-900 text-red-300 border border-red-800 rounded transition-colors"
                                  >
                                    Reject
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedTrial(trial);
                                      setNotesDraft(trial.adminNotes || '');
                                    }}
                                    className="px-2.5 py-1.5 text-xs font-medium border border-zinc-700 hover:border-zinc-500 text-zinc-200 rounded transition-colors"
                                  >
                                    Details
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* C. MEMBERSHIP ENQUIRIES */}
              {activeTab === 'enquiries' && (
                <div className="space-y-4">
                  {enquiries.length === 0 ? (
                    <div className="p-10 text-center bg-[#111114] border border-zinc-800 rounded-lg text-sm text-zinc-400">
                      No membership enquiries submitted yet.
                    </div>
                  ) : (
                    <div className="bg-[#111114] border border-zinc-800 rounded-lg overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-zinc-800 text-xs uppercase tracking-wider text-zinc-400">
                            <th className="py-3.5 px-4 font-semibold">Customer</th>
                            <th className="py-3.5 px-4 font-semibold">Plan</th>
                            <th className="py-3.5 px-4 font-semibold">Notes</th>
                            <th className="py-3.5 px-4 font-semibold">Status</th>
                            <th className="py-3.5 px-4 font-semibold text-right">Contact</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/80">
                          {enquiries.map((enq) => (
                            <tr key={enq.id} className="hover:bg-zinc-900/40">
                              <td className="py-3.5 px-4">
                                <div className="font-semibold text-white">{enq.fullName}</div>
                                <div className="text-xs text-zinc-400 tabular-nums">
                                  {enq.phone} · {enq.email}
                                </div>
                              </td>
                              <td className="py-3.5 px-4 text-zinc-200">
                                {enq.planName} · <span className="capitalize text-zinc-400">{enq.billingCycle}</span>
                              </td>
                              <td className="py-3.5 px-4 text-xs text-zinc-400 max-w-xs truncate">
                                {enq.message || '—'}
                              </td>
                              <td className="py-3.5 px-4">
                                <select
                                  aria-label={`Update status for ${enq.fullName}`}
                                  value={enq.status}
                                  disabled={savingId === enq.id}
                                  onChange={(e) =>
                                    void handleEnquiryStatus(
                                      enq.id,
                                      e.target.value as MembershipEnquiry['status']
                                    )
                                  }
                                  className="px-2.5 py-1.5 bg-[#09090B] border border-zinc-700 rounded text-xs text-white focus:border-orange-500 focus:outline-none"
                                >
                                  <option value="new">New</option>
                                  <option value="contacted">Contacted</option>
                                  <option value="converted">Converted</option>
                                  <option value="closed">Closed</option>
                                </select>
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <div className="inline-flex items-center gap-2">
                                  <a
                                    href={`tel:${enq.phone}`}
                                    aria-label={`Call ${enq.fullName}`}
                                    className="w-8 h-8 rounded border border-zinc-700 flex items-center justify-center text-zinc-300 hover:text-white hover:border-zinc-500"
                                  >
                                    <Phone className="w-3.5 h-3.5" />
                                  </a>
                                  <a
                                    href={`mailto:${enq.email}`}
                                    aria-label={`Email ${enq.fullName}`}
                                    className="w-8 h-8 rounded border border-zinc-700 flex items-center justify-center text-zinc-300 hover:text-white hover:border-zinc-500"
                                  >
                                    <Mail className="w-3.5 h-3.5" />
                                  </a>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* D. CONTACT MESSAGES */}
              {activeTab === 'messages' && (
                <div className="space-y-4">
                  {messages.length === 0 ? (
                    <div className="p-10 text-center bg-[#111114] border border-zinc-800 rounded-lg text-sm text-zinc-400">
                      No contact messages received yet.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`p-5 rounded-lg border ${
                            msg.isRead
                              ? 'bg-[#111114] border-zinc-800/80'
                              : 'bg-[#15151A] border-orange-500/50'
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                            <div>
                              <div className="flex items-center gap-2.5">
                                <span className="font-semibold text-white">{msg.fullName}</span>
                                <span className="text-xs text-zinc-500">·</span>
                                <span className="text-xs text-orange-400 font-medium">{msg.subject}</span>
                                {!msg.isRead && (
                                  <span className="text-xs font-semibold text-amber-400">· Unread</span>
                                )}
                              </div>
                              <div className="text-xs text-zinc-400 mt-0.5 tabular-nums">
                                {msg.email} {msg.phone ? `· ${msg.phone}` : ''}
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                disabled={savingId === msg.id}
                                onClick={() => void handleToggleMessageRead(msg.id, !msg.isRead)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-zinc-700 hover:border-zinc-500 text-zinc-200 rounded transition-colors"
                              >
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                {msg.isRead ? 'Mark Unread' : 'Mark as Read'}
                              </button>
                              <a
                                href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject)}`}
                                className="px-3 py-1.5 text-xs font-semibold bg-zinc-900 border border-zinc-700 text-white rounded hover:bg-zinc-800"
                              >
                                Reply
                              </a>
                            </div>
                          </div>
                          <p className="text-sm text-zinc-300 leading-relaxed">{msg.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* E. WEBSITE SETTINGS */}
              {activeTab === 'settings' && settingsForm && (
                <form onSubmit={handleSaveSettings} className="space-y-8 max-w-4xl">
                  <div className="bg-[#111114] border border-zinc-800 rounded-lg p-6 space-y-5">
                    <h2 className="text-base font-bold text-white border-b border-zinc-800 pb-3">
                      Business Identity &amp; Contact Details
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="s-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                          Business Name
                        </label>
                        <input
                          id="s-name"
                          type="text"
                          required
                          value={settingsForm.businessName}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, businessName: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 rounded-md text-sm text-white focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="s-tag" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                          Tagline
                        </label>
                        <input
                          id="s-tag"
                          type="text"
                          required
                          value={settingsForm.tagline}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, tagline: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 rounded-md text-sm text-white focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div>
                        <label htmlFor="s-phone" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                          Contact Number
                        </label>
                        <input
                          id="s-phone"
                          type="text"
                          required
                          value={settingsForm.phone}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, phone: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 rounded-md text-sm text-white tabular-nums focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="s-wa" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                          WhatsApp Number (Digits)
                        </label>
                        <input
                          id="s-wa"
                          type="text"
                          required
                          value={settingsForm.whatsappNumber}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 rounded-md text-sm text-white tabular-nums focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="s-email" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                          Business Email
                        </label>
                        <input
                          id="s-email"
                          type="email"
                          required
                          value={settingsForm.email}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, email: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 rounded-md text-sm text-white focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="s-addr" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                          Street Address
                        </label>
                        <input
                          id="s-addr"
                          type="text"
                          required
                          value={settingsForm.address}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, address: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 rounded-md text-sm text-white focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="s-city" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                          City &amp; PIN
                        </label>
                        <input
                          id="s-city"
                          type="text"
                          required
                          value={settingsForm.city}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, city: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 rounded-md text-sm text-white focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div>
                        <label htmlFor="s-wk" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                          Mon–Sat Opening Hours
                        </label>
                        <input
                          id="s-wk"
                          type="text"
                          required
                          value={settingsForm.openingHoursWeekday}
                          onChange={(e) =>
                            setSettingsForm({
                              ...settingsForm,
                              openingHoursWeekday: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 rounded-md text-sm text-white focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="s-sun" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                          Sunday Opening Hours
                        </label>
                        <input
                          id="s-sun"
                          type="text"
                          required
                          value={settingsForm.openingHoursSunday}
                          onChange={(e) =>
                            setSettingsForm({
                              ...settingsForm,
                              openingHoursSunday: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 rounded-md text-sm text-white focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="s-map" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                          Google Maps Location Query
                        </label>
                        <input
                          id="s-map"
                          type="text"
                          required
                          value={settingsForm.mapQuery}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, mapQuery: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 rounded-md text-sm text-white focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Membership Pricing Editor */}
                  <div className="bg-[#111114] border border-zinc-800 rounded-lg p-6 space-y-5">
                    <h2 className="text-base font-bold text-white border-b border-zinc-800 pb-3">
                      Editable Membership Prices (INR)
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      {plansForm.map((plan) => (
                        <div key={plan.id} className="p-4 rounded-md bg-[#09090B] border border-zinc-800 space-y-3">
                          <div className="font-display text-xl font-bold uppercase text-white">
                            {plan.name}
                          </div>
                          <div>
                            <label className="block text-xs text-zinc-400 mb-1">
                              Monthly Price (₹)
                            </label>
                            <input
                              type="number"
                              min={100}
                              value={plan.monthlyPriceInr}
                              onChange={(e) => {
                                const val = Number(e.target.value) || 0;
                                setPlansForm((prev) =>
                                  prev.map((p) =>
                                    p.id === plan.id ? { ...p, monthlyPriceInr: val } : p
                                  )
                                );
                              }}
                              className="w-full px-3 py-2 bg-[#111114] border border-zinc-700 rounded text-sm text-white tabular-nums focus:border-orange-500 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-zinc-400 mb-1">
                              Yearly Price (₹)
                            </label>
                            <input
                              type="number"
                              min={1000}
                              value={plan.yearlyPriceInr}
                              onChange={(e) => {
                                const val = Number(e.target.value) || 0;
                                setPlansForm((prev) =>
                                  prev.map((p) =>
                                    p.id === plan.id ? { ...p, yearlyPriceInr: val } : p
                                  )
                                );
                              }}
                              className="w-full px-3 py-2 bg-[#111114] border border-zinc-700 rounded text-sm text-white tabular-nums focus:border-orange-500 focus:outline-none"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-zinc-950 font-bold text-sm uppercase tracking-wide rounded-md transition-colors"
                  >
                    {savingSettings && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                    {savingSettings ? 'Saving Changes...' : 'Save Settings & Pricing'}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>

      {/* Trial Details Modal */}
      {selectedTrial && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Trial booking details"
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedTrial(null)}
        >
          <div
            className="max-w-lg w-full bg-[#111114] border border-zinc-800 rounded-lg p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <h2 className="font-display text-2xl font-bold uppercase text-white">
                  {selectedTrial.fullName}
                </h2>
                <p className="text-xs text-zinc-400 tabular-nums mt-0.5">
                  {selectedTrial.phone} · {selectedTrial.email}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close booking details"
                onClick={() => setSelectedTrial(null)}
                className="w-9 h-9 rounded border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-xs text-zinc-500">Preferred Date</div>
                <div className="text-zinc-200 tabular-nums">{selectedTrial.preferredDate}</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Preferred Time</div>
                <div className="text-zinc-200 tabular-nums">{selectedTrial.preferredTime}</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Fitness Goal</div>
                <div className="text-zinc-200">{selectedTrial.fitnessGoal}</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Current Status</div>
                <StatusLabel status={selectedTrial.status} />
              </div>
            </div>

            {selectedTrial.message && (
              <div>
                <div className="text-xs text-zinc-500 mb-1">Applicant Message</div>
                <p className="text-sm text-zinc-300 bg-[#09090B] border border-zinc-800 rounded p-3">
                  {selectedTrial.message}
                </p>
              </div>
            )}

            <div>
              <label htmlFor="admin-notes" className="block text-xs text-zinc-400 mb-1.5">
                Administrator Notes
              </label>
              <textarea
                id="admin-notes"
                rows={3}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Assign trainer, confirm call notes..."
                className="w-full px-3 py-2 bg-[#09090B] border border-zinc-700 rounded text-sm text-white focus:border-orange-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() =>
                  void handleTrialStatus(selectedTrial.id, 'rejected', notesDraft)
                }
                className="px-3.5 py-2 text-xs font-semibold bg-red-950/80 border border-red-800 text-red-200 rounded hover:bg-red-900"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() =>
                  void handleTrialStatus(selectedTrial.id, 'completed', notesDraft)
                }
                className="px-3.5 py-2 text-xs font-semibold border border-zinc-700 text-zinc-200 rounded hover:bg-zinc-900"
              >
                Mark Completed
              </button>
              <button
                type="button"
                onClick={() =>
                  void handleTrialStatus(selectedTrial.id, 'approved', notesDraft)
                }
                className="px-4 py-2 text-xs font-bold bg-orange-500 hover:bg-orange-400 text-zinc-950 rounded"
              >
                Approve &amp; Save Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function StatusLabel({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending: 'text-amber-400',
    new: 'text-amber-400',
    approved: 'text-emerald-400',
    converted: 'text-emerald-400',
    contacted: 'text-sky-400',
    completed: 'text-zinc-300',
    rejected: 'text-red-400',
    closed: 'text-zinc-500',
  };
  return (
    <span className={`text-xs font-semibold uppercase tracking-wider ${styles[status] || 'text-zinc-400'}`}>
      {status}
    </span>
  );
}

import React, { useState } from 'react';
import { AlertCircle, Calendar, CheckCircle2, Clock, Loader2, Shield } from 'lucide-react';
import { useGym } from '../context/GymContext';
import { SeoHead } from '../components/SeoHead';

const TIME_SLOTS = [
  '6:00 AM – 7:00 AM',
  '7:30 AM – 8:30 AM',
  '9:00 AM – 10:00 AM',
  '5:00 PM – 6:00 PM',
  '6:30 PM – 7:30 PM',
  '8:00 PM – 9:00 PM',
];

const FITNESS_GOALS = [
  'Strength & Muscle Building',
  'Weight Loss & Conditioning',
  'Beginner Gym Orientation',
  'Athletic Performance & Mobility',
  'Personal Training Assessment',
];

export function FreeTrialPage() {
  const { settings } = useGym();
  const todayIso = new Date().toISOString().slice(0, 10);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [fitnessGoal, setFitnessGoal] = useState(FITNESS_GOALS[0]);
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    message: string;
    preferredDate: string;
    preferredTime: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setError(null);
    setSubmittedInfo(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!preferredDate || preferredDate < todayIso) {
      setError('Please choose today or a future date for your trial session.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/trial-bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          preferredDate,
          preferredTime,
          fitnessGoal,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit trial booking.');
      }
      setSubmittedInfo({
        message: data.message,
        preferredDate: data.booking.preferredDate,
        preferredTime: data.booking.preferredTime,
      });
      setFullName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to submit booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title={`Book a Free Trial — ${settings.businessName}`}
        description="Request a free trial workout session at Iron House Fitness. Choose your preferred date, time slot, and fitness goal."
      />

      <section className="py-16 lg:py-20 bg-[#09090B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
                Free Trial Pass
              </p>
              <h1
                className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white tracking-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                Request Your Complimentary Trial Session
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Test our weight floor, turf area, and coaching approach before choosing a membership plan.
              </p>
            </div>

            <div className="bg-[#111114] border border-zinc-800 rounded-lg p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-white">1. Choose Your Slot</h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Pick a date and time window that fits your daily routine.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-white">2. Admin Review &amp; Approval</h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    All trial requests remain pending until an administrator reviews slot availability and confirms your pass.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-white">3. Zero-Pressure Floor Tour</h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Carry clean indoor shoes, a water bottle, and a towel for your guided workout.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#111114] border border-zinc-800 rounded-lg p-6 sm:p-8">
            <h2 className="font-display text-3xl font-bold uppercase text-white mb-2">
              Trial Booking Request
            </h2>
            <p className="text-sm text-zinc-400 mb-6">
              Fill out all required fields below. Duplicate requests for the same email and date are automatically prevented.
            </p>

            {submittedInfo && (
              <div
                role="status"
                className="mb-6 p-5 rounded-lg bg-amber-950/50 border border-amber-700/70 text-amber-100 space-y-2"
              >
                <div className="flex items-center gap-2 font-semibold text-amber-300 text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Request Received — Pending Admin Approval</span>
                </div>
                <p className="text-sm text-amber-100/90">{submittedInfo.message}</p>
                <p className="text-xs font-mono text-amber-300/90 tabular-nums">
                  Requested Slot: {submittedInfo.preferredDate} · {submittedInfo.preferredTime}
                </p>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-lg bg-red-950/60 border border-red-800 flex items-start gap-3 text-sm text-red-200"
              >
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="t-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="t-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Priya Menon"
                    className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="t-phone" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    id="t-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white placeholder-zinc-500 focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="t-email" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                  Email Address *
                </label>
                <input
                  id="t-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="priya@example.com"
                  className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white placeholder-zinc-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="t-date" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Preferred Date *
                  </label>
                  <input
                    id="t-date"
                    type="date"
                    required
                    min={todayIso}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white focus:outline-none tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="t-time" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Preferred Time *
                  </label>
                  <select
                    id="t-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white focus:outline-none"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="t-goal" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                  Primary Fitness Goal *
                </label>
                <select
                  id="t-goal"
                  value={fitnessGoal}
                  onChange={(e) => setFitnessGoal(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white focus:outline-none"
                >
                  {FITNESS_GOALS.map((goal) => (
                    <option key={goal} value={goal}>
                      {goal}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="t-msg" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                  Additional Message
                </label>
                <textarea
                  id="t-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Any prior injuries, training experience, or questions..."
                  className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white placeholder-zinc-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-zinc-950 font-bold text-sm uppercase tracking-wide rounded-md transition-colors"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                {submitting ? 'Submitting Request...' : 'Request Free Trial'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

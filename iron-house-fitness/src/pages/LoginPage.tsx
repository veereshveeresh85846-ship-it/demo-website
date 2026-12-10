import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, Loader2, LogOut, ShieldCheck, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useGym } from '../context/GymContext';
import { SeoHead } from '../components/SeoHead';

export function LoginPage() {
  const { settings } = useGym();
  const { user, profile, loading, authError, signInWithGoogle, logout } = useAuth();

  return (
    <>
      <SeoHead
        title={`Sign In — ${settings.businessName}`}
        description="Sign in to Iron House Fitness to verify your account or access the protected gym administrator dashboard."
      />

      <section className="min-h-[72vh] flex items-center justify-center bg-[#09090B] px-4 py-16">
        <div className="max-w-md w-full bg-[#111114] border border-zinc-800 rounded-lg p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-2">
            Account Access
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white tracking-tight mb-3">
            Sign In To {settings.businessName}
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed mb-6">
            Authorized gym administrators can manage trial requests, membership enquiries, messages, and website pricing from the Admin Dashboard.
          </p>

          {authError && (
            <div
              role="alert"
              className="mb-6 p-3.5 rounded-md bg-red-950/60 border border-red-800 flex items-start gap-2.5 text-sm text-red-200"
            >
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{authError}</span>
            </div>
          )}

          {loading ? (
            <div className="py-8 flex items-center justify-center gap-2.5 text-sm text-zinc-400">
              <Loader2 className="w-5 h-5 animate-spin text-orange-500" aria-hidden="true" />
              <span>Checking sign-in session...</span>
            </div>
          ) : user && profile ? (
            <div className="space-y-5">
              <div className="p-4 rounded-md bg-[#09090B] border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-zinc-400">Signed in as</span>
                  <span
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      profile.role === 'admin' ? 'text-orange-400' : 'text-zinc-300'
                    }`}
                  >
                    {profile.role}
                  </span>
                </div>
                <div className="text-sm font-semibold text-white">{profile.fullName}</div>
                <div className="text-xs text-zinc-400 break-all">{profile.email}</div>
              </div>

              {profile.role === 'admin' ? (
                <Link
                  to="/admin"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-orange-500 hover:bg-orange-400 text-zinc-950 font-bold text-sm uppercase tracking-wide rounded-md transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  Open Admin Dashboard
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              ) : (
                <div className="p-4 rounded-md bg-zinc-900/70 border border-zinc-800 text-xs text-zinc-300 leading-relaxed flex items-start gap-2.5">
                  <UserCheck className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Your account has standard member access. Only authorized administrator emails configured on the server can access the Admin Dashboard.
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={() => void logout()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-zinc-700 hover:border-zinc-500 text-zinc-200 text-sm font-medium rounded-md transition-colors"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="w-full inline-flex items-center justify-center gap-3 px-5 py-3 bg-white hover:bg-zinc-100 text-zinc-950 font-semibold text-sm rounded-md transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                Continue with Google
              </button>
              <p className="text-xs text-zinc-500 text-center">
                Role permissions are verified on the server.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useGym } from '../context/GymContext';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/membership', label: 'Membership' },
  { to: '/trainers', label: 'Trainers' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { settings } = useGym();
  const { profile } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#09090B]/95 backdrop-blur-md border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-xl sm:text-2xl font-extrabold tracking-wider uppercase text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded"
        >
          {settings.businessName}
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive
                    ? 'text-white border-orange-500'
                    : 'text-zinc-400 border-transparent hover:text-white hover:border-zinc-700'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (+ mobile menu toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={profile?.role === 'admin' ? '/admin' : '/login'}
            className="hidden md:inline-flex text-xs font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0 px-2 py-1"
          >
            {profile?.role === 'admin' ? 'Admin' : 'Login'}
          </Link>
          <Link
            to="/free-trial"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold bg-orange-500 hover:bg-orange-400 text-zinc-950 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            Join Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-zinc-800 text-zinc-200 hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0D0D10] border-b border-zinc-800 px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-zinc-900 text-orange-400'
                      : 'text-zinc-300 hover:bg-zinc-900/60 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-zinc-800 flex items-center gap-3">
              <Link
                to="/free-trial"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 text-sm font-semibold bg-orange-500 hover:bg-orange-400 text-zinc-950 rounded-md transition-colors"
              >
                Join Now
              </Link>
              <Link
                to={profile?.role === 'admin' ? '/admin' : '/login'}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 text-sm font-medium border border-zinc-700 text-zinc-200 hover:bg-zinc-900 rounded-md transition-colors"
              >
                {profile?.role === 'admin' ? 'Admin' : 'Login'}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

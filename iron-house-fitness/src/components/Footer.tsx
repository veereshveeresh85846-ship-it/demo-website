import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { useGym } from '../context/GymContext';

export function Footer() {
  const { settings } = useGym();

  return (
    <footer className="bg-[#060608] border-t border-zinc-800/80 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="font-display text-2xl font-extrabold tracking-wider text-white block">
              {settings.businessName}
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed">{settings.tagline}</p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Demo Showcase Template — Sample address, contact details, prices, and member figures are illustrative placeholders editable via the Admin Dashboard.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider uppercase text-zinc-200 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/membership" className="hover:text-white transition-colors">
                  Membership Plans
                </Link>
              </li>
              <li>
                <Link to="/trainers" className="hover:text-white transition-colors">
                  Trainers
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-white transition-colors">
                  Facilities
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Member Actions */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider uppercase text-zinc-200 mb-4">
              Get Started
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/free-trial" className="text-orange-400 hover:text-orange-300 transition-colors font-medium">
                  Book a Free Trial
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Location
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Member &amp; Admin Login
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-3 text-sm">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-zinc-200 mb-4">
              Gym Location (Sample)
            </h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {settings.address}, {settings.city}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-orange-500 shrink-0" aria-hidden="true" />
              <a href={`tel:${settings.phone}`} className="hover:text-white transition-colors tabular-nums">
                {settings.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-orange-500 shrink-0" aria-hidden="true" />
              <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors break-all">
                {settings.email}
              </a>
            </div>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Iron House Fitness on Instagram"
                className="w-9 h-9 rounded-md border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Iron House Fitness on YouTube"
                className="w-9 h-9 rounded-md border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {settings.businessName}. All rights reserved.</p>
          <p>{settings.openingHoursWeekday} · {settings.openingHoursSunday}</p>
        </div>
      </div>
    </footer>
  );
}

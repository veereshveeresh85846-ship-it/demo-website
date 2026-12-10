import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, ExternalLink, Loader2, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { useGym } from '../context/GymContext';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const { settings } = useGym();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const mapQuery = encodeURIComponent(settings.mapQuery || settings.address);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const mapDirectUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  const whatsappDigits = settings.whatsappNumber.replace(/\D/g, '') || '919876500000';
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Hello ${settings.businessName}, I would like to enquire about memberships and gym timings.`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSuccess(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 5) {
      setError('Please write a message of at least 5 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact-messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not send message.');
      }
      setSuccess(data.message);
      setFullName('');
      setPhone('');
      setEmail('');
      setSubject('General Enquiry');
      setMessage('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title={`Contact Us — ${settings.businessName}`}
        description="Get in touch with Iron House Fitness. View gym address, business hours, map location, WhatsApp enquiry, and send a message."
      />

      <section className="py-16 lg:py-20 bg-[#09090B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
              Contact &amp; Location
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white tracking-tight mb-3">
              Visit Or Reach Out Anytime
            </h1>
            <p className="text-sm text-zinc-400">
              Clearly marked sample business contact details—fully customizable from the Admin Dashboard Settings panel.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left column: Contact Info + Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#111114] border border-zinc-800 rounded-lg p-6 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                      Gym Address (Sample Placeholder)
                    </div>
                    <p className="text-sm text-zinc-200">{settings.address}</p>
                    <p className="text-sm text-zinc-400">{settings.city}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                      Phone (Sample)
                    </div>
                    <a
                      href={`tel:${settings.phone}`}
                      className="text-sm text-zinc-200 hover:text-orange-400 transition-colors tabular-nums"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                      Email (Sample)
                    </div>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-sm text-zinc-200 hover:text-orange-400 transition-colors break-all"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                      Business Hours
                    </div>
                    <p className="text-sm text-zinc-200">{settings.openingHoursWeekday}</p>
                    <p className="text-sm text-zinc-400">{settings.openingHoursSunday}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#15803D] hover:bg-[#16A34A] text-white text-sm font-semibold rounded-md transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>

              {/* Configurable Google Maps Embed */}
              <div className="bg-[#111114] border border-zinc-800 rounded-lg overflow-hidden">
                <div className="px-5 py-3 border-b border-zinc-800 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Location Map (Configurable)
                  </span>
                  <a
                    href={mapDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-orange-400 hover:text-orange-300"
                  >
                    Open Map
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="w-full h-64 bg-zinc-950">
                  <iframe
                    title={`${settings.businessName} location map`}
                    src={mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0 grayscale contrast-125 invert-[0.92] hue-rotate-180"
                  />
                </div>
              </div>
            </div>

            {/* Right column: Contact Enquiry Form */}
            <div className="lg:col-span-7 bg-[#111114] border border-zinc-800 rounded-lg p-6 sm:p-8">
              <h2 className="font-display text-3xl font-bold uppercase text-white mb-2">
                Send Us a Message
              </h2>
              <p className="text-sm text-zinc-400 mb-6">
                Questions about corporate tie-ups, student timings, or personal training? Drop a note below.
              </p>

              {success && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-lg bg-emerald-950/60 border border-emerald-700/70 flex items-start gap-3 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{success}</span>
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
                    <label htmlFor="c-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white placeholder-zinc-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white placeholder-zinc-500 focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white placeholder-zinc-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-subject" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                      Topic
                    </label>
                    <select
                      id="c-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white focus:outline-none"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Personal Training">Personal Training</option>
                      <option value="Student / Corporate Group">Student / Corporate Group</option>
                      <option value="Feedback">Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our team assist you?"
                    className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-zinc-950 font-bold text-sm uppercase tracking-wide rounded-md transition-colors"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  {submitting ? 'Sending Message...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

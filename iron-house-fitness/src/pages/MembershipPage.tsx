import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useGym } from '../context/GymContext';
import { SeoHead } from '../components/SeoHead';

export function MembershipPage() {
  const { settings, plans, loading } = useGym();
  const [searchParams] = useSearchParams();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const formRef = useRef<HTMLDivElement>(null);

  const [selectedPlanSlug, setSelectedPlanSlug] = useState('pro');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  useEffect(() => {
    const paramPlan = searchParams.get('plan')?.toLowerCase();
    if (paramPlan && ['basic', 'pro', 'premium'].includes(paramPlan)) {
      setSelectedPlanSlug(paramPlan);
    }
  }, [searchParams]);

  const handleChoosePlan = (slug: string) => {
    setSelectedPlanSlug(slug);
    setSubmitSuccess(null);
    setSubmitError(null);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitError(null);
    setSubmitSuccess(null);

    if (fullName.trim().length < 2) {
      setSubmitError('Please enter your full name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setSubmitError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setSubmitError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/membership-enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          planSlug: selectedPlanSlug,
          billingCycle,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to submit enquiry.');
      }
      setSubmitSuccess(data.message);
      setFullName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title={`Membership Plans — ${settings.businessName}`}
        description="Compare Basic, Pro, and Premium gym memberships with monthly and yearly options. Submit a membership enquiry online."
      />

      <section className="py-16 lg:py-20 bg-[#09090B] border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
                Membership Plans
              </p>
              <h1
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Choose Your Training Tier
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 mt-3">
                Sample illustrative pricing in INR—editable anytime by the gym administrator. No online payment is collected on this demo website.
              </p>
            </div>

            {/* Interactive Monthly / Yearly Toggle */}
            <div
              role="group"
              aria-label="Billing cycle"
              className="inline-flex items-center p-1 bg-[#141418] border border-zinc-800 rounded-lg shrink-0 self-start"
            >
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  billingCycle === 'monthly'
                    ? 'bg-orange-500 text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('yearly')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  billingCycle === 'yearly'
                    ? 'bg-orange-500 text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Yearly (Save ~17%)
              </button>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 rounded-lg bg-zinc-900/60 border border-zinc-800 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {plans.map((plan) => {
                const price =
                  billingCycle === 'monthly' ? plan.monthlyPriceInr : plan.yearlyPriceInr;
                const monthlyEquivalent = Math.round(plan.yearlyPriceInr / 12);

                return (
                  <div
                    key={plan.id}
                    className={`rounded-lg p-7 flex flex-col justify-between border ${
                      plan.isPopular
                        ? 'bg-[#141418] border-orange-500/80'
                        : 'bg-[#111114] border-zinc-800'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h2 className="font-display text-3xl font-bold uppercase text-white">
                          {plan.name}
                        </h2>
                        {plan.isPopular && (
                          <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                            Recommended
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-400 mb-6">{plan.tagline}</p>

                      <div className="mb-6 pb-6 border-b border-zinc-800">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-display text-4xl sm:text-5xl font-extrabold text-white tabular-nums">
                            ₹{price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-sm text-zinc-400">
                            /{billingCycle === 'monthly' ? 'month' : 'year'}
                          </span>
                        </div>
                        {billingCycle === 'yearly' && (
                          <p className="text-xs text-orange-400 mt-1.5 tabular-nums">
                            Effective ₹{monthlyEquivalent.toLocaleString('en-IN')}/month billed annually
                          </p>
                        )}
                      </div>

                      <ul className="space-y-3 mb-8">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-300">
                            <Check className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleChoosePlan(plan.slug)}
                      className={`w-full px-4 py-3 rounded-md text-sm font-semibold transition-colors ${
                        plan.isPopular
                          ? 'bg-orange-500 hover:bg-orange-400 text-zinc-950'
                          : 'bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700'
                      }`}
                    >
                      Join Now — {plan.name}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Membership Enquiry Form + Terms */}
      <section ref={formRef} className="py-20 bg-[#0D0D10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
              Membership Enquiry
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white mb-2">
              Reserve Your Membership Rate
            </h2>
            <p className="text-sm text-zinc-400 mb-8">
              Submit your contact details and preferred tier. Our front desk team will call you to complete registration in person—no online card charge is taken here.
            </p>

            {submitSuccess && (
              <div
                role="status"
                className="mb-6 p-4 rounded-lg bg-emerald-950/60 border border-emerald-700/70 flex items-start gap-3 text-sm text-emerald-200"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{submitSuccess}</span>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-lg bg-red-950/60 border border-red-800 flex items-start gap-3 text-sm text-red-200"
              >
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 bg-[#111114] border border-zinc-800 rounded-lg p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="enq-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rahul Verma"
                    className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="enq-phone" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white placeholder-zinc-500 focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="enq-email" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rahul@example.com"
                    className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="enq-plan" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Selected Plan *
                  </label>
                  <select
                    id="enq-plan"
                    value={selectedPlanSlug}
                    onChange={(e) => setSelectedPlanSlug(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white focus:outline-none"
                  >
                    {plans.map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.name} — ₹
                        {(billingCycle === 'monthly' ? p.monthlyPriceInr : p.yearlyPriceInr).toLocaleString('en-IN')}
                        /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="enq-message" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                  Questions or Preferred Start Date
                </label>
                <textarea
                  id="enq-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred workout hours or personal training questions..."
                  className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 focus:border-orange-500 rounded-md text-sm text-white placeholder-zinc-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-zinc-950 font-bold text-sm uppercase tracking-wide rounded-md transition-colors"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                {submitting ? 'Submitting Enquiry...' : 'Submit Membership Enquiry'}
              </button>
            </form>
          </div>

          {/* Terms and Conditions */}
          <div className="lg:col-span-5">
            <div className="bg-[#111114] border border-zinc-800 rounded-lg p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold uppercase text-white mb-4">
                Membership Terms &amp; Conditions
              </h3>
              <ul className="space-y-3.5 text-sm text-zinc-400 leading-relaxed">
                <li>
                  <strong className="text-zinc-200">01. Demo Pricing Notice:</strong> Prices displayed (₹999, ₹1,499, ₹2,499) are illustrative sample rates for Indian fitness clubs and can be adjusted in the Admin Dashboard.
                </li>
                <li>
                  <strong className="text-zinc-200">02. No Online Payment Collection:</strong> Submitting an enquiry registers your interest; membership activation and fee payment are completed at the gym reception desk.
                </li>
                <li>
                  <strong className="text-zinc-200">03. Yearly Plan Pause Policy:</strong> Annual memberships may include up to 30 days of scheduled freeze time for travel or medical recovery with prior notice.
                </li>
                <li>
                  <strong className="text-zinc-200">04. Gym Floor Etiquette:</strong> Members are expected to carry clean indoor training shoes, use a workout towel, and re-rack weights after each set.
                </li>
                <li>
                  <strong className="text-zinc-200">05. Health Readiness:</strong> New joiners undergo a brief readiness questionnaire and movement screen before heavy loading.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

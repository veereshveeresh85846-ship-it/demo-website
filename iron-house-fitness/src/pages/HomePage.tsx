import { Link } from 'react-router-dom';
import { ArrowRight, Check, Dumbbell, HeartPulse, ShieldCheck, Sparkles, Timer, Users } from 'lucide-react';
import { useGym } from '../context/GymContext';
import { MediaImage } from '../components/MediaImage';
import { SeoHead } from '../components/SeoHead';

const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Modern Calibrated Equipment',
    description:
      'Competition-spec power racks, knurled Olympic barbells, selectorized machines, and calibrated plates maintained weekly.',
    icon: Dumbbell,
  },
  {
    index: '02',
    title: 'Certified Strength Coaches',
    description:
      'Floor coaches trained in biomechanics, progressive overload, and safe form cues for both first-timers and experienced lifters.',
    icon: ShieldCheck,
  },
  {
    index: '03',
    title: 'Structured Personal Training',
    description:
      '1-on-1 coaching roadmaps tailored around Indian work schedules, travel calendars, and measurable strength milestones.',
    icon: Users,
  },
  {
    index: '04',
    title: 'Flexible Membership Tiers',
    description:
      'Straightforward monthly and annual options with transparent pricing and zero surprise annual maintenance charges.',
    icon: Timer,
  },
  {
    index: '05',
    title: 'Hygienic Training Floor',
    description:
      'Hospital-grade floor sanitization, fresh air circulation, chilled RO hydration stations, and regularly serviced locker suites.',
    icon: Sparkles,
  },
  {
    index: '06',
    title: 'Dedicated Workout Zones',
    description:
      'Purpose-built separation between heavy barbell platforms, functional turf conditioning, cardio bays, and personal coaching.',
    icon: HeartPulse,
  },
];

const DEMO_STATS = [
  { value: '500+', label: 'Active Members' },
  { value: '10+', label: 'Professional Trainers' },
  { value: '50+', label: 'Equipment Stations' },
  { value: '5+', label: 'Years Experience' },
];

const TRAINING_PROGRAMS = [
  {
    num: '01',
    name: 'Weight Training',
    detail: 'Structured hypertrophy and compound resistance splits across free weights and plate-loaded machines.',
  },
  {
    num: '02',
    name: 'Personal Training',
    detail: 'Dedicated 1-on-1 supervision with custom macro guidance, technique correction, and weekly check-ins.',
  },
  {
    num: '03',
    name: 'Cardio Training',
    detail: 'Curved non-motorized treadmills, Concept2 rowers, and assault bikes for aerobic and HIIT conditioning.',
  },
  {
    num: '04',
    name: 'Strength Training',
    detail: 'Progressive squat, bench, and deadlift programming built around measurable strength blocks.',
  },
  {
    num: '05',
    name: 'Functional Training',
    detail: 'Sled pushes, kettlebell complexes, battle ropes, and core stability work on our 25-meter turf lane.',
  },
  {
    num: '06',
    name: 'Weight Loss Programs',
    detail: 'Sustainable fat-loss coaching pairing metabolic conditioning with habit-based Indian nutrition routines.',
  },
];

const DEMO_TESTIMONIALS = [
  {
    quote:
      'After two years of inconsistent home workouts, the structured strength splits and morning coach check-ins helped me drop 8 kg in 16 weeks while adding 30 kg to my deadlift.',
    author: 'Siddharth Kulkarni',
    role: 'Product Manager, Bengaluru · Member 14 Months',
  },
  {
    quote:
      'As a complete beginner, walking into a weight room felt intimidating. My trainer spent the first month teaching barbell fundamentals and posture—now I train four mornings a week.',
    author: 'Ananya Sharma',
    role: 'Architect · Pro Plan Member',
  },
  {
    quote:
      'Clean racks, zero waiting for squat platforms before 8 AM, and trainers who actually correct technique instead of rushing reps.',
    author: 'Vikramaditya Rao',
    role: 'Software Engineer · Premium Plan Member',
  },
];

export function HomePage() {
  const { settings, plans, trainers, loading } = useGym();

  return (
    <>
      <SeoHead
        title={`${settings.businessName} — Build Strength. Build Discipline.`}
        description="Train harder, move better, and achieve your fitness goals with expert coaching, modern strength equipment, and flexible memberships at Iron House Fitness."
      />

      {/* Hero Section */}
      <section className="relative min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden border-b border-zinc-800/80">
        <MediaImage
          src="/src/assets/images/hero_iron_house_1796823102324.jpg"
          alt="Iron House Fitness main strength training floor with matte black squat racks and orange ceiling beam lighting"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/80 to-[#09090B]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28 w-full">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-orange-400 mb-4">
              {settings.tagline}
            </p>
            <h1
              className="font-display font-extrabold uppercase text-white tracking-tight leading-[0.95] mb-6"
              style={{ fontSize: 'clamp(2.75rem, 5.5vw, 4.75rem)', textWrap: 'balance' }}
            >
              BUILD YOUR STRONGEST SELF.
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed mb-8 max-w-xl">
              Train harder, move better and achieve your fitness goals with expert guidance.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/free-trial"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-wide bg-orange-500 hover:bg-orange-400 text-zinc-950 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                JOIN NOW
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/membership"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold uppercase tracking-wide bg-zinc-950/75 hover:bg-zinc-900 text-white border border-zinc-700 hover:border-zinc-500 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
              >
                EXPLORE MEMBERSHIPS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* B. Illustrative Statistics Bar */}
      <section className="bg-[#0D0D10] border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
              Facility Snapshot
            </h2>
            <span className="text-xs text-zinc-500">Illustrative demo content</span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {DEMO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border border-zinc-800/90 bg-[#121216] rounded-lg p-6"
              >
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-orange-500 tabular-nums leading-none mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-zinc-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A. Why Choose Us */}
      <section className="py-20 bg-[#09090B] border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
              Why Choose Us
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Engineered For Consistent Training
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.index}
                  className="bg-[#111114] border border-zinc-800/90 rounded-lg p-6 transition-colors hover:border-zinc-700"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.index}.
                    </span>
                    <Icon className="w-5 h-5 text-orange-500" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* C. Training Programs */}
      <section className="py-20 bg-[#0D0D10] border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
                Training Programs
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Disciplines Built Around Real Results
              </h2>
            </div>
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-400 hover:text-orange-300 transition-colors whitespace-nowrap shrink-0"
            >
              Tour Training Zones
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRAINING_PROGRAMS.map((program) => (
              <div
                key={program.num}
                className="border border-zinc-800 bg-[#09090B] rounded-lg p-6 flex flex-col justify-between transition-colors hover:border-zinc-700"
              >
                <div>
                  <span className="font-mono text-xs text-orange-500 block mb-3 tabular-nums">
                    {program.num}.
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">{program.name}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{program.detail}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-zinc-900">
                  <Link
                    to="/free-trial"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-orange-400 transition-colors"
                  >
                    Book Trial Session
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. Membership Preview */}
      <section className="py-20 bg-[#09090B] border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
                Membership Preview
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Transparent Monthly Plans
              </h2>
              <p className="text-sm text-zinc-400 mt-2">
                Sample Indian pricing — customizable directly from the Admin Dashboard.
              </p>
            </div>
            <Link
              to="/membership"
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-400 hover:text-orange-300 transition-colors whitespace-nowrap shrink-0"
            >
              Compare Monthly &amp; Yearly
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-80 rounded-lg bg-zinc-900/60 border border-zinc-800 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-lg p-7 flex flex-col justify-between border ${
                    plan.isPopular
                      ? 'bg-[#141418] border-orange-500/70'
                      : 'bg-[#111114] border-zinc-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-display text-2xl font-bold uppercase text-white">
                        {plan.name}
                      </h3>
                      {plan.isPopular && (
                        <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                          Most Selected
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-400 mb-6">{plan.tagline}</p>

                    <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-zinc-800">
                      <span className="font-display text-4xl font-extrabold text-white tabular-nums">
                        ₹{plan.monthlyPriceInr.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-zinc-400">/month</span>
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

                  <Link
                    to={`/membership?plan=${plan.slug}`}
                    className={`w-full text-center px-4 py-3 rounded-md text-sm font-semibold transition-colors ${
                      plan.isPopular
                        ? 'bg-orange-500 hover:bg-orange-400 text-zinc-950'
                        : 'bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700'
                    }`}
                  >
                    Join {plan.name}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* E. Trainer Preview */}
      <section className="py-20 bg-[#0D0D10] border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
                Coaching Team
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Guided By Experienced Coaches
              </h2>
              <p className="text-sm text-zinc-400 mt-2">
                Illustrative demo trainer profiles representing floor coaching disciplines.
              </p>
            </div>
            <Link
              to="/trainers"
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-400 hover:text-orange-300 transition-colors whitespace-nowrap shrink-0"
            >
              Meet All Trainers
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trainers.map((trainer) => (
              <div
                key={trainer.id}
                className="bg-[#111114] border border-zinc-800 rounded-lg overflow-hidden flex flex-col"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-zinc-900">
                  <MediaImage
                    src={trainer.imageUrl}
                    alt={`${trainer.name} — ${trainer.specialization}`}
                    className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                    fallbackTitle={trainer.name}
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-zinc-400 mb-1.5 flex items-center gap-2">
                      <span>{trainer.specialization}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{trainer.experienceYears} yrs exp</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{trainer.name}</h3>
                    <p className="text-xs text-orange-400 mb-3">{trainer.role}</p>
                    <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                      {trainer.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Illustrative Demo Testimonials */}
      <section className="py-20 bg-[#09090B] border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
                Member Stories
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                What Dedicated Consistency Looks Like
              </h2>
            </div>
            <span className="text-xs text-zinc-500">
              Clearly labelled fictional demo testimonials
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEMO_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="bg-[#111114] border border-zinc-800 rounded-lg p-6 flex flex-col justify-between"
              >
                <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="pt-4 border-t border-zinc-800/80">
                  <div className="text-sm font-semibold text-white">{item.author}</div>
                  <div className="text-xs text-zinc-500 mt-0.5">{item.role}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* G. Free Trial CTA */}
      <section className="py-20 bg-[#111114]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400 mb-3">
            Start With One Session
          </p>
          <h2
            className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white tracking-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            Experience The Training Floor Firsthand
          </h2>
          <p className="text-base text-zinc-300 max-w-xl mx-auto mb-8 leading-relaxed">
            Request a guided free trial workout, tour our equipment zones, and discuss a realistic schedule with a certified floor coach.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/free-trial"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold uppercase tracking-wide bg-orange-500 hover:bg-orange-400 text-zinc-950 rounded-md transition-colors"
            >
              Book a Free Trial
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold uppercase tracking-wide border border-zinc-700 hover:border-zinc-500 text-zinc-200 rounded-md transition-colors"
            >
              Visit or Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

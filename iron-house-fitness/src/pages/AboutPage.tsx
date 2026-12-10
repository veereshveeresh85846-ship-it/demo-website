import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import { SeoHead } from '../components/SeoHead';
import { useGym } from '../context/GymContext';

const PILLARS = [
  'Strict floor hygiene and scheduled equipment calibration every week',
  'Dedicated zones so Olympic lifting never crowds cardio or mobility spaces',
  'Beginner-friendly onboarding assessments before starting heavy loads',
  'Practical nutrition and recovery routines built for Indian lifestyles',
];

export function AboutPage() {
  const { settings } = useGym();

  return (
    <>
      <SeoHead
        title={`About Us — ${settings.businessName}`}
        description="Learn about Iron House Fitness, our mission, training philosophy, disciplined gym floor, and why students and professionals train with us."
      />

      <section className="py-16 lg:py-24 bg-[#09090B] border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
                About {settings.businessName}
              </p>
              <h1
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white tracking-tight leading-[0.98] mb-6"
                style={{ textWrap: 'balance' }}
              >
                Where Serious Training Meets Everyday Discipline
              </h1>
              <p className="text-base text-zinc-300 leading-relaxed mb-4">
                {settings.businessName} was designed as an antidote to overcrowded, poorly maintained commercial gyms. We combine heavy-duty strength hardware, dedicated conditioning lanes, and attentive floor coaching inside an uncluttered, dark-steel training space.
              </p>
              <p className="text-base text-zinc-400 leading-relaxed mb-8">
                Whether you are a college student learning barbell fundamentals, a working professional training at 6:00 AM before office hours, or an experienced athlete chasing new strength benchmarks, every square foot is laid out for purposeful work.
              </p>
              <div>
                <Link
                  to="/free-trial"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-wide bg-orange-500 hover:bg-orange-400 text-zinc-950 rounded-md transition-colors"
                >
                  Schedule a Floor Tour
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[340px] rounded-lg overflow-hidden border border-zinc-800">
                <MediaImage
                  src="/src/assets/images/hero_iron_house_1796823102324.jpg"
                  alt="Interior view of Iron House Fitness training floor"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Philosophy */}
      <section className="py-20 bg-[#0D0D10] border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#111114] border border-zinc-800 rounded-lg p-7">
              <span className="font-mono text-xs text-orange-500 block mb-3">01.</span>
              <h2 className="font-display text-2xl font-bold uppercase text-white mb-3">Our Mission</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                To make structured strength training, clean equipment, and honest coaching accessible to working professionals, students, and lifelong learners without gimmicks or intimidating sales pressure.
              </p>
            </div>
            <div className="bg-[#111114] border border-zinc-800 rounded-lg p-7">
              <span className="font-mono text-xs text-orange-500 block mb-3">02.</span>
              <h2 className="font-display text-2xl font-bold uppercase text-white mb-3">Our Vision</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                To set a dependable benchmark for local Indian neighborhood gyms—where equipment works smoothly every day, trainers invest in long-term technique, and members build durable health.
              </p>
            </div>
            <div className="bg-[#111114] border border-zinc-800 rounded-lg p-7">
              <span className="font-mono text-xs text-orange-500 block mb-3">03.</span>
              <h2 className="font-display text-2xl font-bold uppercase text-white mb-3">Gym Philosophy</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Build strength. Build discipline. Real transformation comes from showing up three to five days a week, logging progressive lifts, recovering well, and respecting the basics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Training Environment */}
      <section className="py-20 bg-[#09090B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-lg overflow-hidden border border-zinc-800 aspect-[4/3]">
                <MediaImage
                  src="/src/assets/images/facility_weight_zone_1796823100499.jpg"
                  alt="Calibrated free weights and Olympic lifting platform"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden border border-zinc-800 aspect-[4/3]">
                <MediaImage
                  src="/src/assets/images/facility_cardio_zone_1796823102267.jpg"
                  alt="Cardio machines and sprint turf zone"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
                Training Environment
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white tracking-tight mb-5">
                Why Members Stay With Us
              </h2>
              <ul className="space-y-4 mb-8">
                {PILLARS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/membership"
                  className="px-5 py-2.5 text-sm font-semibold bg-orange-500 hover:bg-orange-400 text-zinc-950 rounded-md transition-colors"
                >
                  View Membership Plans
                </Link>
                <Link
                  to="/trainers"
                  className="px-5 py-2.5 text-sm font-semibold border border-zinc-700 hover:border-zinc-500 text-white rounded-md transition-colors"
                >
                  Meet Trainers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

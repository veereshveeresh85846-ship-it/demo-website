import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Linkedin } from 'lucide-react';
import { useGym } from '../context/GymContext';
import { MediaImage } from '../components/MediaImage';
import { SeoHead } from '../components/SeoHead';

export function TrainersPage() {
  const { settings, trainers, loading } = useGym();

  return (
    <>
      <SeoHead
        title={`Trainers & Coaches — ${settings.businessName}`}
        description="Meet our certified strength, functional conditioning, and hypertrophy coaching team at Iron House Fitness."
      />

      <section className="py-16 lg:py-20 bg-[#09090B] border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
              Coaching Roster
            </p>
            <h1
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Certified Trainers Dedicated To Your Technique
            </h1>
            <p className="text-sm sm:text-base text-zinc-400">
              Clearly identified illustrative demo trainer profiles showing specialization, years of coaching experience, and social links.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-[460px] rounded-lg bg-zinc-900/60 border border-zinc-800 animate-pulse" />
              ))}
            </div>
          ) : trainers.length === 0 ? (
            <div className="p-10 text-center border border-zinc-800 rounded-lg bg-[#111114] text-zinc-400">
              No trainer profiles available yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {trainers.map((trainer) => (
                <article
                  key={trainer.id}
                  className="bg-[#111114] border border-zinc-800 rounded-lg overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[3/4] w-full overflow-hidden bg-zinc-900">
                      <MediaImage
                        src={trainer.imageUrl}
                        alt={`${trainer.name} portrait`}
                        className="w-full h-full object-cover object-top"
                        fallbackTitle={trainer.name}
                      />
                    </div>
                    <div className="p-6">
                      <div className="text-xs text-zinc-400 mb-2 flex items-center gap-2">
                        <span>{trainer.specialization}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums text-orange-400 font-semibold">
                          {trainer.experienceYears} Years Experience
                        </span>
                      </div>
                      <h2 className="font-display text-2xl font-bold uppercase text-white">
                        {trainer.name}
                      </h2>
                      <p className="text-xs text-zinc-400 mb-4">{trainer.role}</p>
                      <p className="text-sm text-zinc-300 leading-relaxed">{trainer.bio}</p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-zinc-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      {trainer.instagramUrl && (
                        <a
                          href={trainer.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${trainer.name} Instagram`}
                          className="w-9 h-9 rounded-md border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
                        >
                          <Instagram className="w-4 h-4" />
                        </a>
                      )}
                      {trainer.linkedinUrl && (
                        <a
                          href={trainer.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${trainer.name} LinkedIn`}
                          className="w-9 h-9 rounded-md border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    <Link
                      to="/free-trial"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-orange-400 hover:text-orange-300 transition-colors"
                    >
                      Book Trial Consultation
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

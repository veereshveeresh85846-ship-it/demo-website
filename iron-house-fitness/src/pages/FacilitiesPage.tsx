import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import { FacilitySchematic } from '../components/FacilitySchematic';
import { SeoHead } from '../components/SeoHead';
import { useGym } from '../context/GymContext';

const FACILITY_ZONES = [
  {
    num: '01',
    title: 'Weight Training Area',
    spec: '2,800 sq ft · Calibrated Plates & Dumbbells up to 50 kg',
    description:
      'Equipped with heavy-gauge half racks, competition Olympic barbells, deadlift platforms with high-density shock tiles, and full dumbbell runs.',
    image: '/src/assets/images/facility_weight_zone_1796823100499.jpg',
    schematic: null as null | 'changing' | 'lockers' | 'hydration' | 'parking',
  },
  {
    num: '02',
    title: 'Cardio & Conditioning Section',
    spec: '1,600 sq ft · Curved Treadmills, Rowers & 25m Sprint Turf',
    description:
      'Non-motorized sprint treadmills, Concept2 ergs, assault air bikes, and a dedicated sled turf lane designed for low-impact conditioning.',
    image: '/src/assets/images/facility_cardio_zone_1796823102267.jpg',
    schematic: null,
  },
  {
    num: '03',
    title: 'Personal Training Zone',
    spec: 'Private Coaching Bays · Functional Rig & Mobility Tools',
    description:
      'Dedicated 1-on-1 coaching area with kettlebells, gymnastics rings, plyo boxes, and unobstructed sightlines for technical video review and cueing.',
    image: '/src/assets/images/hero_iron_house_1796823102324.jpg',
    schematic: null,
  },
  {
    num: '04',
    title: 'Changing Rooms & Shower Suites',
    spec: 'Separate Men & Women Wings · Sanitized Hourly',
    description:
      'Spacious private shower cubicles with hot water, well-lit grooming mirrors, hair dryers, and clean ventilation for members heading straight to work.',
    image: null,
    schematic: 'changing' as const,
  },
  {
    num: '05',
    title: 'Ventilated Locker Facilities',
    spec: '80+ Steel Day Lockers · Digital PIN Access',
    description:
      'Heavy-duty steel lockers fitted with simple digital PIN keypads so you can securely store gym bags, laptops, and lifting belts during your session.',
    image: null,
    schematic: 'lockers' as const,
  },
  {
    num: '06',
    title: 'Chilled Drinking Water Station',
    spec: 'RO + UV Multi-Stage Filtration · 8°C Dispensing',
    description:
      'Complimentary chilled purified hydration points positioned across both the weight floor and cardio bay for quick bottle refills.',
    image: null,
    schematic: 'hydration' as const,
  },
  {
    num: '07',
    title: 'Member Parking',
    spec: 'Dedicated Two-Wheeler & Car Bays (Location Dependent)',
    description:
      'Marked ground-level and basement parking bays available for early-morning and evening members, with well-lit entry access.',
    image: null,
    schematic: 'parking' as const,
  },
];

export function FacilitiesPage() {
  const { settings } = useGym();

  return (
    <>
      <SeoHead
        title={`Facilities & Zones — ${settings.businessName}`}
        description="Explore our weight training floor, cardio turf, personal training zone, changing rooms, digital lockers, hydration stations, and parking."
      />

      <section className="py-16 lg:py-20 bg-[#09090B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
              Gym Facilities
            </p>
            <h1
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Seven Purpose-Built Zones Under One Roof
            </h1>
            <p className="text-base text-zinc-400">
              Every zone is organized to reduce wait times, maintain hygiene, and support focused workouts from warm-up to post-session recovery.
            </p>
          </div>

          <div className="space-y-8">
            {FACILITY_ZONES.map((zone, idx) => (
              <div
                key={zone.num}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 bg-[#111114] border border-zinc-800 rounded-lg overflow-hidden items-stretch"
              >
                <div
                  className={`lg:col-span-6 min-h-[260px] ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  {zone.image ? (
                    <MediaImage
                      src={zone.image}
                      alt={zone.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <FacilitySchematic type={zone.schematic!} />
                  )}
                </div>

                <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-center">
                  <div className="text-xs font-mono text-orange-400 mb-2">
                    {zone.num}. · {zone.spec}
                  </div>
                  <h2 className="font-display text-3xl font-bold uppercase text-white mb-3">
                    {zone.title}
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                    {zone.description}
                  </p>
                  <div>
                    <Link
                      to="/free-trial"
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400 hover:text-orange-300 transition-colors"
                    >
                      Experience This Zone With a Free Trial
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

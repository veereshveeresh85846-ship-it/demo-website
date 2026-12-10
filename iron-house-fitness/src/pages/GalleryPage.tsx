import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import { SeoHead } from '../components/SeoHead';
import { useGym } from '../context/GymContext';

interface GalleryItem {
  id: string;
  title: string;
  category: 'Strength Floor' | 'Cardio & Turf' | 'Coaching';
  caption: string;
  imageUrl: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Main Power Rack Avenue',
    category: 'Strength Floor',
    caption: 'Matte black steel squat racks and Olympic platforms under warm architectural beam lighting.',
    imageUrl: '/src/assets/images/hero_iron_house_1796823102324.jpg',
  },
  {
    id: 'g2',
    title: 'Free Weight & Deadlift Bay',
    category: 'Strength Floor',
    caption: 'Knurled steel dumbbell tiers paired with shock-absorbing Olympic lifting platforms.',
    imageUrl: '/src/assets/images/facility_weight_zone_1796823100499.jpg',
  },
  {
    id: 'g3',
    title: 'Sprint Turf & Ergometer Line',
    category: 'Cardio & Turf',
    caption: '25-meter sled track alongside curved non-motorized treadmills and Concept2 rowers.',
    imageUrl: '/src/assets/images/facility_cardio_zone_1796823102267.jpg',
  },
  {
    id: 'g4',
    title: 'Strength Coaching Floor Session',
    category: 'Coaching',
    caption: 'Coach Arjun Mehta guiding barbell fundamentals and posture mechanics.',
    imageUrl: '/src/assets/images/trainer_arjun_mehta_1796823100794.jpg',
  },
  {
    id: 'g5',
    title: 'Kettlebell & Functional Conditioning',
    category: 'Coaching',
    caption: 'Coach Kavya Nair demonstrating unilateral lunge mechanics and core bracing.',
    imageUrl: '/src/assets/images/trainer_kavya_nair_1796823101540.jpg',
  },
  {
    id: 'g6',
    title: 'Powerlifting & Hypertrophy Rack Zone',
    category: 'Coaching',
    caption: 'Coach Rohan Deshmukh preparing calibrated barbell sets for compound lifts.',
    imageUrl: '/src/assets/images/trainer_rohan_deshmukh_1796823103201.jpg',
  },
];

const CATEGORIES = ['All', 'Strength Floor', 'Cardio & Turf', 'Coaching'] as const;

export function GalleryPage() {
  const { settings } = useGym();
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIdx, filtered.length]);

  const activeItem = selectedIdx !== null ? filtered[selectedIdx] : null;

  return (
    <>
      <SeoHead
        title={`Photo Gallery — ${settings.businessName}`}
        description="Browse Iron House Fitness interior photography across our strength floor, cardio turf, and coaching sessions."
      />

      <section className="py-16 lg:py-20 bg-[#09090B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400 mb-3">
                Facility Gallery
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white tracking-tight">
                Inside Iron House Fitness
              </h1>
            </div>

            {/* Category filter tabs */}
            <div
              role="group"
              aria-label="Gallery category filter"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#141418] border border-zinc-800 rounded-lg self-start"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIdx(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeCategory === category
                      ? 'bg-orange-500 text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className="group text-left bg-[#111114] border border-zinc-800 rounded-lg overflow-hidden transition-colors hover:border-orange-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                  <MediaImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="text-xs text-orange-400 font-medium mb-1">{item.category}</div>
                  <h2 className="text-base font-bold text-white mb-1">{item.title}</h2>
                  <p className="text-xs text-zinc-400 line-clamp-2">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Image Viewer */}
      {activeItem && selectedIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#111114] border border-zinc-800 rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-800">
              <div>
                <span className="text-xs text-orange-400">{activeItem.category}</span>
                <h3 className="text-base font-bold text-white">{activeItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close image viewer"
                className="w-10 h-10 rounded-md border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:bg-zinc-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black max-h-[70vh] flex items-center justify-center overflow-hidden">
              <MediaImage
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="max-h-[70vh] w-auto object-contain"
              />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setSelectedIdx((selectedIdx - 1 + filtered.length) % filtered.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-black/75 border border-zinc-700 text-white flex items-center justify-center hover:bg-zinc-900"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setSelectedIdx((selectedIdx + 1) % filtered.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-black/75 border border-zinc-700 text-white flex items-center justify-center hover:bg-zinc-900"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 text-sm text-zinc-300 flex items-center justify-between gap-4">
              <span>{activeItem.caption}</span>
              <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                {selectedIdx + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

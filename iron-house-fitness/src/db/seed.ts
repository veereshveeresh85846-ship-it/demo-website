import { db } from './index.ts';
import { gymSettings, membershipPlans, trainers } from './schema.ts';
import { asc } from 'drizzle-orm';

let seedPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (seedPromise) {
    return seedPromise;
  }

  seedPromise = (async () => {
    try {
      const existingPlans = await db.select().from(membershipPlans).limit(1);
      if (existingPlans.length === 0) {
        await db
          .insert(membershipPlans)
          .values([
            {
              slug: 'basic',
              name: 'Basic',
              tagline: 'For consistent solo training',
              monthlyPriceInr: 999,
              yearlyPriceInr: 9990,
              features: [
                'Full gym floor access (6 AM – 10 PM)',
                'Standard selectorized & free-weight equipment',
                'General workout & stretching area',
                'Locker & filtered hydration access',
              ],
              isPopular: false,
              sortOrder: 1,
              isActive: true,
            },
            {
              slug: 'pro',
              name: 'Pro',
              tagline: 'For strength & conditioning progression',
              monthlyPriceInr: 1499,
              yearlyPriceInr: 14990,
              features: [
                'Unlimited all-hours gym access',
                'Full cardio, turf & Olympic strength racks',
                'Bi-monthly fitness & body composition assessment',
                'Introductory workout programming session',
              ],
              isPopular: true,
              sortOrder: 2,
              isActive: true,
            },
            {
              slug: 'premium',
              name: 'Premium',
              tagline: 'For dedicated coached transformation',
              monthlyPriceInr: 2499,
              yearlyPriceInr: 24990,
              features: [
                'All Pro membership privileges included',
                '1-on-1 personal training strategy consultation',
                'Custom periodized strength & nutrition blueprint',
                'Priority trainer & assessment scheduling support',
              ],
              isPopular: false,
              sortOrder: 3,
              isActive: true,
            },
          ])
          .onConflictDoNothing();
      }

      const existingTrainers = await db.select().from(trainers).limit(1);
      if (existingTrainers.length === 0) {
        await db.insert(trainers).values([
          {
            name: 'Arjun Mehta',
            role: 'Head Strength Coach (Demo Profile)',
            specialization: 'Barbell Strength & Athletic Conditioning',
            experienceYears: 8,
            bio: 'Illustrative demo coach profile specializing in progressive barbell mechanics, injury-resilient programming, and structured athletic conditioning for working professionals.',
            imageUrl: '/src/assets/images/trainer_arjun_mehta_1796823100794.jpg',
            instagramUrl: 'https://instagram.com',
            linkedinUrl: 'https://linkedin.com',
            sortOrder: 1,
            isActive: true,
          },
          {
            name: 'Kavya Nair',
            role: 'Functional & Mobility Lead (Demo Profile)',
            specialization: 'Functional Training, Kettlebells & Fat Loss',
            experienceYears: 6,
            bio: 'Illustrative demo coach profile focused on sustainable body recomposition, kettlebell conditioning, and joint mobility for beginners and busy schedules.',
            imageUrl: '/src/assets/images/trainer_kavya_nair_1796823101540.jpg',
            instagramUrl: 'https://instagram.com',
            linkedinUrl: 'https://linkedin.com',
            sortOrder: 2,
            isActive: true,
          },
          {
            name: 'Rohan Deshmukh',
            role: 'Hypertrophy Specialist (Demo Profile)',
            specialization: 'Powerlifting & Lean Muscle Hypertrophy',
            experienceYears: 7,
            bio: 'Illustrative demo coach profile guiding intermediate and advanced lifters through structured hypertrophy blocks, squat/bench/deadlift technique, and recovery.',
            imageUrl: '/src/assets/images/trainer_rohan_deshmukh_1796823103201.jpg',
            instagramUrl: 'https://instagram.com',
            linkedinUrl: 'https://linkedin.com',
            sortOrder: 3,
            isActive: true,
          },
        ]);
      }

      const existingSettings = await db.select().from(gymSettings).limit(1);
      if (existingSettings.length === 0) {
        await db.insert(gymSettings).values({
          businessName: 'IRON HOUSE FITNESS',
          tagline: 'BUILD STRENGTH. BUILD DISCIPLINE.',
          phone: '+91 98765 00000',
          whatsappNumber: '919876500000',
          email: 'hello@ironhousefitness.example',
          address: '42, 100 Feet Road, Indiranagar (Sample Placeholder Address)',
          city: 'Bengaluru, Karnataka 560038',
          openingHoursWeekday: 'Mon – Sat: 5:30 AM – 10:30 PM',
          openingHoursSunday: 'Sunday: 7:00 AM – 8:00 PM',
          mapQuery: '100 Feet Road Indiranagar Bengaluru',
        });
      }
    } catch (err) {
      seedPromise = null;
      throw err;
    }
  })();

  return seedPromise;
}

export async function getPublicBootstrapData() {
  try {
    await ensureSeeded();
    const [plans, trainerRows, settingsRows] = await Promise.all([
      db.select().from(membershipPlans).orderBy(asc(membershipPlans.sortOrder)),
      db.select().from(trainers).orderBy(asc(trainers.sortOrder)),
      db.select().from(gymSettings).limit(1),
    ]);

    return {
      plans: plans.filter((p) => p.isActive),
      trainers: trainerRows.filter((t) => t.isActive),
      settings: settingsRows[0] ?? null,
    };
  } catch (error) {
    console.error('Database query failed in getPublicBootstrapData:', error);
    throw new Error('Unable to load gym catalog data.', { cause: error });
  }
}

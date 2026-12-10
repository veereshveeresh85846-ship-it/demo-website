import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const profiles = pgTable(
  'profiles',
  {
    id: serial('id').primaryKey(),
    uid: text('uid').notNull().unique(),
    email: text('email').notNull(),
    fullName: text('full_name').default('').notNull(),
    role: text('role').default('member').notNull(), // 'member' | 'admin'
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [index('idx_profiles_email').on(table.email)]
);

export const membershipPlans = pgTable(
  'membership_plans',
  {
    id: serial('id').primaryKey(),
    slug: text('slug').notNull().unique(),
    name: text('name').notNull(),
    tagline: text('tagline').notNull(),
    monthlyPriceInr: integer('monthly_price_inr').notNull(),
    yearlyPriceInr: integer('yearly_price_inr').notNull(),
    features: jsonb('features').$type<string[]>().notNull(),
    isPopular: boolean('is_popular').default(false).notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [index('idx_plans_sort').on(table.sortOrder)]
);

export const trainers = pgTable(
  'trainers',
  {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    role: text('role').notNull(),
    specialization: text('specialization').notNull(),
    experienceYears: integer('experience_years').notNull(),
    bio: text('bio').notNull(),
    imageUrl: text('image_url').notNull(),
    instagramUrl: text('instagram_url').default('').notNull(),
    linkedinUrl: text('linkedin_url').default('').notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [index('idx_trainers_sort').on(table.sortOrder)]
);

export const trialBookings = pgTable(
  'trial_bookings',
  {
    id: serial('id').primaryKey(),
    fullName: text('full_name').notNull(),
    phone: text('phone').notNull(),
    email: text('email').notNull(),
    preferredDate: text('preferred_date').notNull(),
    preferredTime: text('preferred_time').notNull(),
    fitnessGoal: text('fitness_goal').notNull(),
    message: text('message').default('').notNull(),
    status: text('status').default('pending').notNull(), // 'pending' | 'approved' | 'rejected' | 'completed'
    adminNotes: text('admin_notes').default('').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [
    index('idx_trial_status').on(table.status),
    index('idx_trial_email_date').on(table.email, table.preferredDate),
  ]
);

export const membershipEnquiries = pgTable(
  'membership_enquiries',
  {
    id: serial('id').primaryKey(),
    fullName: text('full_name').notNull(),
    phone: text('phone').notNull(),
    email: text('email').notNull(),
    planId: integer('plan_id').references(() => membershipPlans.id, {
      onDelete: 'set null',
    }),
    planSlug: text('plan_slug').notNull(),
    planName: text('plan_name').notNull(),
    billingCycle: text('billing_cycle').default('monthly').notNull(), // 'monthly' | 'yearly'
    message: text('message').default('').notNull(),
    status: text('status').default('new').notNull(), // 'new' | 'contacted' | 'converted' | 'closed'
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [index('idx_membership_enq_status').on(table.status)]
);

export const contactMessages = pgTable(
  'contact_messages',
  {
    id: serial('id').primaryKey(),
    fullName: text('full_name').notNull(),
    phone: text('phone').default('').notNull(),
    email: text('email').notNull(),
    subject: text('subject').default('General Enquiry').notNull(),
    message: text('message').notNull(),
    isRead: boolean('is_read').default(false).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [index('idx_contact_is_read').on(table.isRead)]
);

export const gymSettings = pgTable('gym_settings', {
  id: serial('id').primaryKey(),
  businessName: text('business_name').notNull(),
  tagline: text('tagline').notNull(),
  phone: text('phone').notNull(),
  whatsappNumber: text('whatsapp_number').notNull(),
  email: text('email').notNull(),
  address: text('address').notNull(),
  city: text('city').notNull(),
  openingHoursWeekday: text('opening_hours_weekday').notNull(),
  openingHoursSunday: text('opening_hours_sunday').notNull(),
  mapQuery: text('map_query').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

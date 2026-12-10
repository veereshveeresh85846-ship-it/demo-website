export interface GymSettings {
  id: number;
  businessName: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  city: string;
  openingHoursWeekday: string;
  openingHoursSunday: string;
  mapQuery: string;
  updatedAt?: string;
}

export interface MembershipPlan {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  monthlyPriceInr: number;
  yearlyPriceInr: number;
  features: string[];
  isPopular: boolean;
  sortOrder: number;
  isActive: boolean;
}

export interface Trainer {
  id: number;
  name: string;
  role: string;
  specialization: string;
  experienceYears: number;
  bio: string;
  imageUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  sortOrder: number;
}

export interface TrialBooking {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  fitnessGoal: string;
  message: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  adminNotes: string;
  createdAt: string;
}

export interface MembershipEnquiry {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  planSlug: string;
  planName: string;
  billingCycle: 'monthly' | 'yearly';
  message: string;
  status: 'new' | 'contacted' | 'converted' | 'closed';
  createdAt: string;
}

export interface ContactMessage {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface UserProfile {
  id: number;
  uid: string;
  email: string;
  fullName: string;
  role: 'member' | 'admin';
}

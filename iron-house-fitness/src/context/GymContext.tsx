import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { GymSettings, MembershipPlan, Trainer } from '../types/gym';

interface GymContextValue {
  settings: GymSettings;
  plans: MembershipPlan[];
  trainers: Trainer[];
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
}

const DEFAULT_SETTINGS: GymSettings = {
  id: 1,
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
};

const GymContext = createContext<GymContextValue>({
  settings: DEFAULT_SETTINGS,
  plans: [],
  trainers: [],
  loading: true,
  error: null,
  refreshData: async () => {},
});

export function GymProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<GymSettings>(DEFAULT_SETTINGS);
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshData = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch('/api/public/bootstrap');
      if (!res.ok) {
        throw new Error('Failed to load gym details.');
      }
      const data = await res.json();
      if (data.settings) setSettings(data.settings);
      if (Array.isArray(data.plans)) setPlans(data.plans);
      if (Array.isArray(data.trainers)) setTrainers(data.trainers);
    } catch (err) {
      console.error('Bootstrap fetch error:', err);
      setError('Unable to reach live gym server. Showing standard catalog.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  return (
    <GymContext.Provider value={{ settings, plans, trainers, loading, error, refreshData }}>
      {children}
    </GymContext.Provider>
  );
}

export function useGym() {
  return useContext(GymContext);
}

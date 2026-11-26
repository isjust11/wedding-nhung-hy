'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Dict, NhungHyEventData } from './fields';

export type NhungHyContextValue = {
  data: NhungHyEventData;
  t: Dict;
  lang: 'vi' | 'en';
  groom: string;
  bride: string;
  guestName: string;
  eventSlug?: string;
  isEditing: boolean;
  lowPower: boolean;
};

const Ctx = createContext<NhungHyContextValue | null>(null);

export function NhungHyProvider({ value, children }: { value: NhungHyContextValue; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useNhungHy() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useNhungHy must be used within NhungHyProvider');
  return ctx;
}

export function useGuestName(): string {
  const [name, setName] = useState('');
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get('to') || '';
    setName(raw.trim().slice(0, 80));
  }, []);
  return name;
}

export function useLowPower() {
  const [low, setLow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setLow(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);
  return low;
}

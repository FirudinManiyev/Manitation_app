import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ThemeKey } from '@/constants/themes';

export interface Invitation {
  id: string;
  title: string;
  hostName: string;
  date: string;
  time: string;
  location: string;
  description: string;
  theme: ThemeKey;
  createdAt: string;
}

interface InvitationsContextType {
  invitations: Invitation[];
  loading: boolean;
  createInvitation: (data: Omit<Invitation, 'id' | 'createdAt'>) => Promise<Invitation>;
  updateInvitation: (id: string, data: Partial<Omit<Invitation, 'id' | 'createdAt'>>) => Promise<void>;
  deleteInvitation: (id: string) => Promise<void>;
  getInvitation: (id: string) => Invitation | undefined;
}

const STORAGE_KEY = '@invitely_invitations_v1';

const InvitationsContext = createContext<InvitationsContextType | null>(null);

export function InvitationsProvider({ children }: { children: React.ReactNode }) {
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) setInvitations(JSON.parse(stored));
      } catch {
        // ignore storage errors
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const persist = useCallback(async (list: Invitation[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
  }, []);

  const createInvitation = useCallback(async (data: Omit<Invitation, 'id' | 'createdAt'>) => {
    const invitation: Invitation = {
      ...data,
      id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
      createdAt: new Date().toISOString(),
    };
    const updated = [invitation, ...invitations];
    setInvitations(updated);
    await persist(updated);
    return invitation;
  }, [invitations, persist]);

  const updateInvitation = useCallback(async (
    id: string,
    data: Partial<Omit<Invitation, 'id' | 'createdAt'>>
  ) => {
    const updated = invitations.map(inv => inv.id === id ? { ...inv, ...data } : inv);
    setInvitations(updated);
    await persist(updated);
  }, [invitations, persist]);

  const deleteInvitation = useCallback(async (id: string) => {
    const updated = invitations.filter(inv => inv.id !== id);
    setInvitations(updated);
    await persist(updated);
  }, [invitations, persist]);

  const getInvitation = useCallback((id: string) => {
    return invitations.find(inv => inv.id === id);
  }, [invitations]);

  return (
    <InvitationsContext.Provider
      value={{ invitations, loading, createInvitation, updateInvitation, deleteInvitation, getInvitation }}
    >
      {children}
    </InvitationsContext.Provider>
  );
}

export function useInvitations() {
  const ctx = useContext(InvitationsContext);
  if (!ctx) throw new Error('useInvitations must be used within InvitationsProvider');
  return ctx;
}

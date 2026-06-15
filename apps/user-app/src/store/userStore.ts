import { create } from 'zustand';
import type { User, MembershipInfoResponse } from '@laundry/common';

interface UserState {
  token: string | null;
  userId: string | null;
  user: User | null;
  membership: MembershipInfoResponse | null;
  isLoggedIn: boolean;
  login: (token: string, userId: string) => void;
  logout: () => void;
  setUser: (user: User) => void;
  setMembership: (membership: MembershipInfoResponse) => void;
}

export const useUserStore = create<UserState>((set) => ({
  token: localStorage.getItem('token'),
  userId: localStorage.getItem('userId'),
  user: null,
  membership: null,
  isLoggedIn: !!localStorage.getItem('token'),

  login: (token: string, userId: string) => {
    localStorage.setItem('token', token);
    localStorage.setItem('userId', userId);
    set({ token, userId, isLoggedIn: true });
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    set({ token: null, userId: null, user: null, membership: null, isLoggedIn: false });
  },

  setUser: (user: User) => set({ user }),

  setMembership: (membership: MembershipInfoResponse) => set({ membership })
}));

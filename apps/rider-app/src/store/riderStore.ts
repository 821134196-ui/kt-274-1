import { create } from 'zustand';

interface RiderState {
  token: string | null;
  riderId: string | null;
  isLoggedIn: boolean;
  isOnDuty: boolean;
  login: (token: string, riderId: string) => void;
  logout: () => void;
  setOnDuty: (v: boolean) => void;
}

export const useRiderStore = create<RiderState>((set) => ({
  token: localStorage.getItem('rider_token'),
  riderId: localStorage.getItem('rider_id'),
  isLoggedIn: !!localStorage.getItem('rider_token'),
  isOnDuty: false,

  login: (token: string, riderId: string) => {
    localStorage.setItem('rider_token', token);
    localStorage.setItem('rider_id', riderId);
    set({ token, riderId, isLoggedIn: true });
  },

  logout: () => {
    localStorage.removeItem('rider_token');
    localStorage.removeItem('rider_id');
    set({ token: null, riderId: null, isLoggedIn: false, isOnDuty: false });
  },

  setOnDuty: (v: boolean) => set({ isOnDuty: v })
}));

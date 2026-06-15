import { create } from 'zustand';

interface StoreState {
  token: string | null;
  userId: string | null;
  storeId: string | null;
  storeName: string;
  isLoggedIn: boolean;
  login: (token: string, userId: string, storeId: string, storeName: string) => void;
  logout: () => void;
}

export const useStoreState = create<StoreState>((set) => ({
  token: localStorage.getItem('store_token'),
  userId: localStorage.getItem('store_user_id'),
  storeId: localStorage.getItem('store_id'),
  storeName: localStorage.getItem('store_name') || '',
  isLoggedIn: !!localStorage.getItem('store_token'),

  login: (token: string, userId: string, storeId: string, storeName: string) => {
    localStorage.setItem('store_token', token);
    localStorage.setItem('store_user_id', userId);
    localStorage.setItem('store_id', storeId);
    localStorage.setItem('store_name', storeName);
    set({ token, userId, storeId, storeName, isLoggedIn: true });
  },

  logout: () => {
    localStorage.removeItem('store_token');
    localStorage.removeItem('store_user_id');
    localStorage.removeItem('store_id');
    localStorage.removeItem('store_name');
    set({ token: null, userId: null, storeId: null, storeName: '', isLoggedIn: false });
  }
}));

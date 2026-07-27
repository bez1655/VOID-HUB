import { create } from 'zustand';
import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';

const PIN_KEY = 'void_x_pin';
const FAVORITES_KEY = 'void_x_favorites';

type HubStore = {
  isHydrated: boolean;
  isUnlocked: boolean;
  pinLength: number;
  searchQuery: string;
  favorites: number[];
  
  hydrate: () => Promise<void>;
  setSearchQuery: (value: string) => void;
  addFavorite: (siteId: number) => Promise<void>;
  removeFavorite: (siteId: number) => Promise<void>;
  toggleFavorite: (siteId: number) => Promise<void>;
  
  unlockWithPin: (pin: string) => Promise<boolean>;
  unlockWithBiometrics: () => Promise<boolean>;
  lockApp: () => void;
};

export const useHubStore = create<HubStore>((set, get) => ({
  isHydrated: false,
  isUnlocked: false,
  pinLength: 4,
  searchQuery: '',
  favorites: [],

  hydrate: async () => {
    try {
      const savedFavorites = await SecureStore.getItemAsync(FAVORITES_KEY);
      set({ favorites: savedFavorites ? JSON.parse(savedFavorites) : [] });

      const existingPin = await SecureStore.getItemAsync(PIN_KEY);
      if (!existingPin) {
        await SecureStore.setItemAsync(PIN_KEY, '1234');
      }
    } finally {
      set({ isHydrated: true });
    }
  },

  setSearchQuery: (value) => set({ searchQuery: value }),

  addFavorite: async (siteId) => {
    const current = get().favorites;
    if (current.includes(siteId)) return;
    
    const next = [...current, siteId];
    set({ favorites: next });
    await SecureStore.setItemAsync(FAVORITES_KEY, JSON.stringify(next));
  },

  removeFavorite: async (siteId) => {
    const current = get().favorites;
    const next = current.filter((id) => id !== siteId);
    
    set({ favorites: next });
    await SecureStore.setItemAsync(FAVORITES_KEY, JSON.stringify(next));
  },

  toggleFavorite: async (siteId) => {
    const current = get().favorites;
    const next = current.includes(siteId)
      ? current.filter((id) => id !== siteId)
      : [...current, siteId];

    set({ favorites: next });
    await SecureStore.setItemAsync(FAVORITES_KEY, JSON.stringify(next));
  },

  unlockWithPin: async (pin) => {
    const savedPin = await SecureStore.getItemAsync(PIN_KEY);
    const isValid = pin === (savedPin ?? '1234');
    if (isValid) {
      set({ isUnlocked: true });
    }
    return isValid;
  },

  unlockWithBiometrics: async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();

    if (!hasHardware || !enrolled) return false;

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Разблокировать VOID X',
      fallbackLabel: 'Ввести PIN-код',
      cancelLabel: 'Отмена',
      disableDeviceFallback: false,
    });

    if (result.success) {
      set({ isUnlocked: true });
      return true;
    }

    return false;
  },

  lockApp: () => set({ isUnlocked: false }),
}));

import { create } from 'zustand';
import { User, UserRole } from '@/lib/types';
import { MOCK_USERS } from '@/lib/mock-data';

interface AuthState {
  user: User | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  login: (email: string, role: UserRole) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  role: null,
  isAuthenticated: false,
  login: (email, role) => {
    // Find mock user or create default
    const foundUser = MOCK_USERS.find(u => u.email === email) || {
      id: Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0],
      email,
      role,
      avatar: `https://picsum.photos/seed/${email}/100/100`
    };
    set({ user: foundUser, role, isAuthenticated: true });
  },
  logout: () => set({ user: null, role: null, isAuthenticated: false }),
}));
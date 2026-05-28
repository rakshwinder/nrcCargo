import { createContext, useContext } from 'react';
import type { DemoUser, Role } from '../types/domain';

export interface AuthContextValue {
  user: DemoUser | null;
  login: (role: Role) => DemoUser;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}

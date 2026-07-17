import { createContext, useContext } from 'react';
import type { PublicUser } from 'core';

export interface AuthContextValue {
  user: PublicUser | null;
  login: (user: PublicUser) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

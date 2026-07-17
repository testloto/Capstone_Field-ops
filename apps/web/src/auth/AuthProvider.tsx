import { useState } from 'react';
import type { ReactNode } from 'react';
import type { PublicUser } from 'core';
import { AuthContext } from './AuthContext';
import type { AuthContextValue } from './AuthContext';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null);

  const value: AuthContextValue = {
    user,
    login: (loggedInUser) => setUser(loggedInUser),
    logout: () => setUser(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

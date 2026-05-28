import { useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { demoUsers } from '../data/mockData';
import type { DemoUser, Role } from '../types/domain';
import { AuthContext } from './AuthContext';
import type { AuthContextValue } from './AuthContext';

const storageKey = 'nrc-cargo-demo-role';

function getStoredUser() {
  const storedRole = window.localStorage.getItem(storageKey) as Role | null;
  return demoUsers.find((item) => item.role === storedRole) ?? null;
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<DemoUser | null>(() => getStoredUser());

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      login: (role) => {
        const selectedUser = demoUsers.find((item) => item.role === role) ?? demoUsers[0];
        window.localStorage.setItem(storageKey, selectedUser.role);
        setUser(selectedUser);
        return selectedUser;
      },
      logout: () => {
        window.localStorage.removeItem(storageKey);
        setUser(null);
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

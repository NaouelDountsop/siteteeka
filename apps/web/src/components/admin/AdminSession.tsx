import { useMemo, useState, type ReactNode } from 'react';
import { readAdminKey, saveAdminKey, clearAdminKey } from '../../api';
import { AdminSessionContext } from './adminSessionContext';

export function AdminSessionProvider({ children }: { children: ReactNode }) {
  const [adminKey, setKey] = useState<string | null>(() => readAdminKey());

  const value = useMemo(
    () => ({
      adminKey,
      setAdminKey: (key: string) => {
        saveAdminKey(key);
        setKey(key);
      },
      logout: () => {
        clearAdminKey();
        setKey(null);
      },
    }),
    [adminKey],
  );

  return <AdminSessionContext.Provider value={value}>{children}</AdminSessionContext.Provider>;
}

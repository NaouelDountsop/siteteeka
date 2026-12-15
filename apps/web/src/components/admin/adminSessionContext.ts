import { createContext } from 'react';

export type AdminSessionValue = {
  adminKey: string | null;
  setAdminKey: (key: string) => void;
  logout: () => void;
};

export const AdminSessionContext = createContext<AdminSessionValue | null>(null);

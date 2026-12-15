import { useContext } from 'react';
import { AdminSessionContext, type AdminSessionValue } from './adminSessionContext';

export function useAdminSession(): AdminSessionValue {
  const session = useContext(AdminSessionContext);
  if (!session) throw new Error('AdminSessionProvider manquant');
  return session;
}

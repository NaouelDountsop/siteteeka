import { useEffect, useState } from 'react';
import { api, type Kit } from '../api';

export function useKits() {
  const [kits, setKits] = useState<Kit[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    api.kits().then(setKits).catch(() => setError(true));
  }, []);

  return { kits, error };
}

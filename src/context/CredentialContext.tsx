import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from 'react';
import { Credential } from '../features/credentials/types';
import { fetchCredentialsMock } from '../api/credentials';

type Status = 'idle' | 'loading' | 'success' | 'error';

interface CredentialState {
  credentials: Credential[];
  status: Status;
  error: string | null;
  refetch: () => void;
}

const CredentialContext = createContext<CredentialState | undefined>(undefined);

export function CredentialProvider({ children }: { children: ReactNode }) {
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  const loadCredentials = useCallback(async () => {
    setStatus('loading');
    setError(null);

    try {
      const data = await fetchCredentialsMock();
      setCredentials(data);
      setStatus('success');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Something went wrong';
      setError(message);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadCredentials();
  }, [loadCredentials]);

  return (
    <CredentialContext.Provider
      value={{ credentials, status, error, refetch: loadCredentials }}
    >
      {children}
    </CredentialContext.Provider>
  );
}

export function useCredentials(): CredentialState {
  const ctx = useContext(CredentialContext);
  if (!ctx) {
    throw new Error('useCredentials must be used within CredentialProvider');
  }
  return ctx;
}

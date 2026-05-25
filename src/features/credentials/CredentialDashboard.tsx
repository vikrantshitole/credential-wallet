import { useCredentials } from '../../context/CredentialContext';

export default function CredentialDashboard() {
  const { credentials, status, error, refetch } = useCredentials();

  if (status === 'loading' || status === 'idle') {
    return <p role="status">Loading credentials…</p>;
  }

  if (status === 'error') {
    return (
      <div role="alert">
        <p>Failed to load credentials: {error}</p>
        <button onClick={refetch}>Retry</button>
      </div>
    );
  }

  if (credentials.length === 0) {
    return <p>No credentials found. Add one to get started.</p>;
  }

  return (
    <section>
      <h2>My Credentials</h2>
      <p>{credentials.length} credential(s) loaded — UI cards coming in Phase 3.</p>
    </section>
  );
}

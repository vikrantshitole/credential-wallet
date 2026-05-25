import { useCredentials } from '../../context/CredentialContext';
import CredentialCard from './CredentialCard';
import './CredentialDashboard.css';

export default function CredentialDashboard() {
  const { credentials, status, error, refetch } = useCredentials();

  return (
    <section aria-labelledby="dashboard-heading">
      <h2 id="dashboard-heading">My Credentials</h2>

      {(status === 'idle' || status === 'loading') && (
        <div className="dashboard-state" role="status">
          <div className="spinner" aria-hidden="true" />
          <p>Loading your credentials…</p>
        </div>
      )}

      {status === 'error' && (
        <div className="dashboard-state dashboard-state--error" role="alert">
          <p>{error || 'Something went wrong.'}</p>
          <button className="btn btn--primary" onClick={refetch}>
            Retry
          </button>
        </div>
      )}

      {status === 'success' && credentials.length === 0 && (
        <div className="dashboard-state">
          <p>No credentials found. Add one to get started.</p>
        </div>
      )}

      {status === 'success' && credentials.length > 0 && (
        <ul className="credential-grid">
          {credentials.map((cred) => (
            <li key={cred.id}>
              <CredentialCard credential={cred} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

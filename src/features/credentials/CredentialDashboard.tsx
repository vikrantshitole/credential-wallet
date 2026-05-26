import { useCredentials } from '../../context/CredentialContext';
import CredentialCard from './CredentialCard';
import './CredentialDashboard.css';

export default function CredentialDashboard() {
  const { credentials, status, error, refetch } = useCredentials();

  if (status === 'idle' || status === 'loading') {
    return (
      <div className="dashboard-state" role="status">
        <div className="spinner" aria-hidden="true" />
        <p>Loading your credentials…</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="dashboard-state error" role="alert">
        <p>{error}</p>
        <button className="retry-btn" onClick={refetch}>Retry</button>
      </div>
    );
  }

  if (credentials.length === 0) {
    return (
      <div className="dashboard-state">
        <p>No credentials found.</p>
      </div>
    );
  }

  return (
    <section aria-labelledby="dashboard-heading">
      <h2 id="dashboard-heading">My Credentials</h2>
      <ul className="credential-grid">
        {credentials.map((cred) => (
          <li key={cred.id}>
            <CredentialCard credential={cred} />
          </li>
        ))}
      </ul>
    </section>
  );
}

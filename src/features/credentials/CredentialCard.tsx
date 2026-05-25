import { Credential } from './types';
import './CredentialCard.css';

interface Props {
  credential: Credential;
}

const STATUS_LABELS: Record<Credential['status'], string> = {
  active: 'Active',
  expired: 'Expired',
  revoked: 'Revoked',
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function CredentialCard({ credential }: Props) {
  const { type, issuer, issuedAt, status, holderName, maskedSensitiveId } =
    credential;

  return (
    <article className="credential-card" aria-label={`${type} credential`}>
      <div className="card-header">
        <h3 className="card-type">{type}</h3>
        <span className={`card-status card-status--${status}`}>
          {STATUS_LABELS[status]}
        </span>
      </div>

      <dl className="card-details">
        <div className="card-field">
          <dt>Holder</dt>
          <dd>{holderName}</dd>
        </div>
        <div className="card-field">
          <dt>Issuer</dt>
          <dd>{issuer}</dd>
        </div>
        <div className="card-field">
          <dt>Issued</dt>
          <dd>
            <time dateTime={issuedAt}>{formatDate(issuedAt)}</time>
          </dd>
        </div>
        <div className="card-field">
          <dt>ID</dt>
          <dd className="card-sensitive">{maskedSensitiveId}</dd>
        </div>
      </dl>
    </article>
  );
}

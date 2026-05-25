export interface Credential {
  id: string;
  type: string;
  issuer: string;
  issuedAt: string;
  status: 'active' | 'expired' | 'revoked';
  holderName: string;
  maskedSensitiveId: string;
  sensitiveId: string;
}

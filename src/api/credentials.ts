import { Credential } from '../features/credentials/types';

const MOCK_CREDENTIALS: Credential[] = [
  {
    id: 'vc-001',
    type: 'Aadhaar Identity',
    issuer: 'UIDAI',
    issuedAt: '2024-03-15',
    status: 'active',
    holderName: 'Vikrant Shitole',
    maskedSensitiveId: 'XXXX-XXXX-7823',
    sensitiveId: '9412-6538-7823',
  },
  {
    id: 'vc-002',
    type: 'PAN Card',
    issuer: 'Income Tax Department',
    issuedAt: '2023-11-02',
    status: 'active',
    holderName: 'Vikrant Shitole',
    maskedSensitiveId: 'XXXXX4921K',
    sensitiveId: 'BRTPS4921K',
  },
  {
    id: 'vc-003',
    type: 'Driving License',
    issuer: 'RTO Maharashtra',
    issuedAt: '2022-07-20',
    status: 'expired',
    holderName: 'Vikrant Shitole',
    maskedSensitiveId: 'MH-XX-XXXXXXXX42',
    sensitiveId: 'MH-12-2019008742',
  },
  {
    id: 'vc-004',
    type: 'Voter ID',
    issuer: 'Election Commission of India',
    issuedAt: '2021-01-10',
    status: 'active',
    holderName: 'Vikrant Shitole',
    maskedSensitiveId: 'XXXXXXX891',
    sensitiveId: 'UTC2847891',
  },
];

const SIMULATED_DELAY_MS = 800;

export async function fetchCredentials(): Promise<Credential[]> {
  const response = await fetch('/api/credentials');

  if (response.ok) {
    return response.json();
  }

  throw new Error(`Failed to fetch credentials: ${response.status}`);
}

/**
 * Local fallback used when the network request isn't available
 * (e.g. during development without a backend).
 */
export async function fetchCredentialsMock(): Promise<Credential[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_CREDENTIALS), SIMULATED_DELAY_MS);
  });
}

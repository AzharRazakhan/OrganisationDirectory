import { Organisation, OrganisationStatus, RawOrganisation } from '../models/organisation.model';

export function normalizeOrganisation(raw: RawOrganisation, index: number): Organisation {
  const name = typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : `Unnamed organisation ${index + 1}`;
  const statusValue = typeof raw.status === 'string' ? raw.status.toLowerCase() : '';
  const status: OrganisationStatus = ['active', 'inactive', 'suspended'].includes(statusValue)
    ? statusValue as OrganisationStatus : 'unknown';
  const count = typeof raw.memberCount === 'number' ? raw.memberCount : Number(raw.memberCount);
  const created = typeof raw.createdAt === 'number' ? new Date(raw.createdAt) : new Date(String(raw.createdAt ?? ''));
  return { id: Number(raw.id) || index + 1, name, status, memberCount: Number.isFinite(count) && count >= 0 ? count : null,
    owner: typeof raw.owner?.email === 'string' && raw.owner.email.includes('@') ? raw.owner.email : '',
    createdAt: Number.isFinite(created.getTime()) ? created : null };
}

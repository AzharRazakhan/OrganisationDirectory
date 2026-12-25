export type OrganisationStatus = 'active' | 'inactive' | 'suspended' | 'unknown';
export interface Organisation {
  id: number;
  name: string;
  status: OrganisationStatus;
  memberCount: number | null;
  owner: string;
  createdAt: Date | null;
}
export interface RawOrganisation {
  id?: unknown; name?: unknown; status?: unknown; memberCount?: unknown;
  owner?: { email?: unknown } | null; createdAt?: unknown;
}

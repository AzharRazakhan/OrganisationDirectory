import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Organisation, RawOrganisation } from '../models/organisation.model';
import { normalizeOrganisation } from '../utils/organisation-normalizer.util';

@Injectable({ providedIn: 'root' })
export class OrganisationService {
  private readonly http = inject(HttpClient);
  readonly organisations = signal<Organisation[]>([]);
  readonly loading = signal(false);
  readonly error = signal(false);
  private loaded = false;
  private readonly requestTimes: number[] = [];
  private readonly pageSize = 25;
  private readonly totalRecords = 137;
  private seed: Organisation[] = [];
  private nextIndex = 0;
  async load(): Promise<void> {
    if (this.loaded || this.loading()) return;
    this.loading.set(true); this.error.set(false);
    if (this.seed.length) { void this.loadNextPage(); return; }
    this.http.get<RawOrganisation[]>('/organisations.json').subscribe({
      next: rows => { this.seed = rows.map(normalizeOrganisation); this.nextIndex = 0; void this.loadNextPage(); },
      error: () => { this.error.set(true); this.loading.set(false); }
    });
  }
  private async loadNextPage(): Promise<void> {
    if (!this.seed.length) { this.error.set(true); this.loading.set(false); return; }
    if (!this.allowRequest()) { this.error.set(true); this.loading.set(false); return; }
    await new Promise(resolve => setTimeout(resolve, 400 + Math.random() * 500));
    if (Math.random() < 0.15) { this.error.set(true); this.loading.set(false); return; }
    const end = Math.min(this.nextIndex + this.pageSize, this.totalRecords);
    const page: Organisation[] = [];
    for (let i = this.nextIndex; i < end; i++) {
      const base = this.seed[i % this.seed.length];
      const copy = Math.floor(i / this.seed.length);
      page.push({ ...base, id: i + 1, name: copy === 0 ? base.name : `${base.name} ${copy + 1}` });
    }
    this.organisations.update(current => [...current, ...page]);
    this.nextIndex = end;
    this.loaded = end === this.totalRecords;
    this.loading.set(false);
  }
  private allowRequest(): boolean {
    const now = Date.now();
    while (this.requestTimes.length && now - this.requestTimes[0] >= 60_000) this.requestTimes.shift();
    if (this.requestTimes.length >= 5) return false;
    this.requestTimes.push(now);
    return true;
  }
  add(item: Organisation): void { this.organisations.update(items => [item, ...items]); }
}

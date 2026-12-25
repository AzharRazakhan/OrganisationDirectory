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
  async load(): Promise<void> {
    if (this.loaded || this.loading()) return;
    this.loading.set(true); this.error.set(false);
    await new Promise(resolve => setTimeout(resolve, 400 + Math.random() * 500));
    if (Math.random() < 0.15) { this.error.set(true); this.loading.set(false); return; }
    this.http.get<RawOrganisation[]>('/organisations.json').subscribe({
      next: rows => { const base = rows.map(normalizeOrganisation); this.organisations.set(Array.from({ length: 10 }, (_, batch) => base.map((row, i) => ({ ...row, id: batch * base.length + i + 1, name: batch === 0 ? row.name : `${row.name} ${batch + 1}` }))).flat()); this.loaded = true; this.loading.set(false); },
      error: () => { this.error.set(true); this.loading.set(false); }
    });
  }
  add(item: Organisation): void { this.organisations.update(items => [item, ...items]); }
}

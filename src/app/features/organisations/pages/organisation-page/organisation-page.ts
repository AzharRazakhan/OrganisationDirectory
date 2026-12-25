import { Component, computed, CUSTOM_ELEMENTS_SCHEMA, inject, signal } from '@angular/core';
import { FormBuilder, Validators, AbstractControl, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { OrganisationService } from '../../../../core/services/organisation';
import { OrganisationStatus } from '../../../../core/models/organisation.model';
import { ActivatedRoute, Router } from '@angular/router';
import { OrganisationFilters } from '../../components/organisation-filters/organisation-filters';
import { OrganisationList } from '../../components/organisation-list/organisation-list';
import { OrganisationForm } from '../../components/organisation-form/organisation-form';
import { OrganisationPagination } from '../../components/organisation-pagination/organisation-pagination';

@Component({
  selector: 'app-organisation-page',
  imports: [ReactiveFormsModule, OrganisationFilters, OrganisationList, OrganisationForm, OrganisationPagination],
  templateUrl: './organisation-page.html',
  styleUrl: './organisation-page.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class OrganisationPage {
  readonly Math = Math;
  get serviceRef() { return this.service; }
  private readonly service = inject(OrganisationService); private readonly fb = inject(FormBuilder); private readonly route = inject(ActivatedRoute); private readonly router = inject(Router);
  readonly rows = this.service.organisations; readonly loading = this.service.loading; readonly error = this.service.error;
  readonly query = signal(''); readonly status = signal('all'); readonly sort = signal<'name' | 'created'>('name'); readonly ascending = signal(true); readonly modal = signal(false); readonly page = signal(1); readonly pageSize = signal(10); readonly strings = signal<Record<string, string>>({});
  readonly statuses: OrganisationStatus[] = ['active', 'inactive', 'suspended', 'unknown']; private timer: ReturnType<typeof setTimeout> | undefined;
  readonly form = this.fb.nonNullable.group({ name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(80), (c: AbstractControl): ValidationErrors | null => this.rows().some(r => r.name.toLowerCase() === String(c.value).trim().toLowerCase()) ? { duplicate: true } : null]], status: ['active' as OrganisationStatus, Validators.required], owner: ['', [Validators.required, Validators.email]], members: [0, [Validators.min(0)]] });
  readonly filtered = computed(() => { const q = this.query().toLowerCase().trim(); return this.rows().filter(r => (!q || r.name.toLowerCase().includes(q)) && (this.status() === 'all' || r.status === this.status())).sort((a, b) => { const n = this.sort() === 'name' ? a.name.localeCompare(b.name) : (a.createdAt?.getTime() ?? 0) - (b.createdAt?.getTime() ?? 0); return this.ascending() ? n : -n; }); });
  readonly pageRows = computed(() => this.filtered().slice((this.page() - 1) * this.pageSize(), this.page() * this.pageSize())); readonly pages = computed(() => Math.max(1, Math.ceil(this.filtered().length / this.pageSize())));
  constructor() { void this.fetchText(); this.route.queryParamMap.subscribe(p => { this.query.set(p.get('q') ?? ''); this.status.set(p.get('status') ?? 'all'); this.page.set(1); }); void this.service.load(); }
  async fetchText() { try { this.strings.set(await fetch('/en.json').then(r => r.json())); } catch { } }
  t(k: string) { return this.strings()[k] ?? k; } search(v: string) { if (this.timer) clearTimeout(this.timer); this.timer = setTimeout(() => void this.router.navigate([], { relativeTo: this.route, queryParams: { q: v || null }, queryParamsHandling: 'merge' }), 250); } filter(v: string) { void this.router.navigate([], { relativeTo: this.route, queryParams: { status: v === 'all' ? null : v }, queryParamsHandling: 'merge' }); }
  changeSort(k: 'name' | 'created') { if (this.sort() === k) this.ascending.update(x => !x); else { this.sort.set(k); this.ascending.set(true); } }
  goToPage(value: number) { this.page.set(value); }
  changePageSize(value: number) { this.pageSize.set(value); this.page.set(1); }
  showError(k: string) { const c = this.form.controls[k as keyof typeof this.form.controls]; return c.invalid && (c.touched || c.dirty); } message(k: string) { const c = this.form.controls[k as keyof typeof this.form.controls]; if (c.hasError('required')) return this.t('required'); if (c.hasError('minlength') || c.hasError('maxlength')) return this.t('nameLength'); if (c.hasError('duplicate')) return this.t('duplicate'); if (c.hasError('email')) return this.t('email'); if (c.hasError('min')) return this.t('memberCount'); return ''; }
  create() { this.form.markAllAsTouched(); if (this.form.invalid) return; const v = this.form.getRawValue(); this.service.add({ id: Date.now(), name: v.name.trim(), status: v.status, memberCount: v.members, owner: v.owner, createdAt: new Date() }); this.modal.set(false); this.form.reset({ name: '', status: 'active', owner: '', members: 0 }); this.page.set(1); }
}

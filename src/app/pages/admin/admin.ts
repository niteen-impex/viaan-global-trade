// Copyright (c) 2026 Viaan Global Trade. All rights reserved.

import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { API_URL } from '../../api.config';

type Status = 'NEW' | 'CONTACTED' | 'QUOTED' | 'WON' | 'CLOSED';

interface EnquiryRow {
  id: number;
  name: string;
  company: string | null;
  email: string;
  phone: string;
  country: string;
  enquiryType: string | null;
  product: string;
  quantity: string | null;
  unit: string | null;
  destinationPort: string | null;
  incoterm: string | null;
  message: string;
  status: Status;
  adminNotes: string | null;
  createdAt: string;
}

interface PageResponse {
  content: EnquiryRow[];
  page: number;
  totalElements: number;
  totalPages: number;
}

interface Stats {
  total: number;
  newCount: number;
  contacted: number;
  quoted: number;
  won: number;
  closed: number;
}

const KEY_STORE = 'gte-admin-key';

@Component({
  selector: 'app-admin',
  imports: [FormsModule, DatePipe],
  template: `
    <section class="page-hero">
      <div class="container">
        <h1>Enquiries</h1>
        <p>Private admin view. Enquiries submitted on the website are listed here.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        @if (!authed()) {
          <form class="card login" (ngSubmit)="login()">
            <h2>Admin login</h2>
            <label>
              Admin key
              <input type="password" name="key" [(ngModel)]="keyInput" required autocomplete="current-password" />
            </label>
            @if (error()) { <div class="alert">{{ error() }}</div> }
            <button class="btn btn-primary" type="submit" [disabled]="loading()">
              {{ loading() ? 'Checking… (server may take a minute to wake up)' : 'Log in' }}
            </button>
          </form>
        } @else {
          @if (stats(); as s) {
            <div class="stat-row">
              <div class="card mini"><strong>{{ s.total }}</strong><span>Total</span></div>
              <div class="card mini"><strong>{{ s.newCount }}</strong><span>New</span></div>
              <div class="card mini"><strong>{{ s.contacted }}</strong><span>Contacted</span></div>
              <div class="card mini"><strong>{{ s.quoted }}</strong><span>Quoted</span></div>
              <div class="card mini"><strong>{{ s.won }}</strong><span>Won</span></div>
            </div>
          }

          <div class="toolbar">
            <select [ngModel]="filter()" (ngModelChange)="filter.set($event); load(0)" name="filter">
              <option value="">All statuses</option>
              @for (st of statuses; track st) { <option [value]="st">{{ st }}</option> }
            </select>
            <button type="button" class="btn btn-ghost-dark" (click)="load(page())">↻ Refresh</button>
            <button type="button" class="btn btn-ghost-dark" (click)="logout()">Log out</button>
          </div>

          @if (error()) { <div class="alert">{{ error() }}</div> }
          @if (loading()) { <p>Loading…</p> }

          <div class="list">
            @for (e of rows(); track e.id) {
              <details class="card row">
                <summary>
                  <span class="badge" [attr.data-s]="e.status">{{ e.status }}</span>
                  <strong>{{ e.product }}</strong>
                  <span>{{ e.name }} · {{ e.country }}</span>
                  <span class="muted">{{ e.createdAt | date: 'd MMM y, h:mm a' }}</span>
                </summary>
                <div class="detail">
                  <dl>
                    <dt>Company</dt><dd>{{ e.company || '—' }}</dd>
                    <dt>Email</dt><dd><a [href]="'mailto:' + e.email">{{ e.email }}</a></dd>
                    <dt>Phone</dt><dd><a [href]="'https://wa.me/' + digits(e.phone)" target="_blank" rel="noopener">{{ e.phone }}</a></dd>
                    <dt>Type</dt><dd>{{ e.enquiryType || '—' }}</dd>
                    <dt>Quantity</dt><dd>{{ e.quantity ? e.quantity + ' ' + (e.unit || '') : '—' }}</dd>
                    <dt>Port / Incoterm</dt><dd>{{ e.destinationPort || '—' }} / {{ e.incoterm || '—' }}</dd>
                  </dl>
                  <p class="msg">{{ e.message }}</p>
                  <div class="edit">
                    <select #st>
                      @for (s of statuses; track s) { <option [value]="s" [selected]="s === e.status">{{ s }}</option> }
                    </select>
                    <input #notes type="text" placeholder="Notes (e.g. sent quote on 5 Dec)" [value]="e.adminNotes ?? ''" />
                    <button type="button" class="btn btn-primary" (click)="save(e, st.value, notes.value)">Save</button>
                    <button type="button" class="btn btn-danger" (click)="remove(e)">Delete</button>
                  </div>
                </div>
              </details>
            } @empty {
              @if (!loading()) { <p>No enquiries yet.</p> }
            }
          </div>

          @if (totalPages() > 1) {
            <div class="toolbar">
              <button type="button" class="btn btn-ghost-dark" [disabled]="page() === 0" (click)="load(page() - 1)">← Prev</button>
              <span>Page {{ page() + 1 }} of {{ totalPages() }}</span>
              <button type="button" class="btn btn-ghost-dark" [disabled]="page() + 1 >= totalPages()" (click)="load(page() + 1)">Next →</button>
            </div>
          }
        }
      </div>
    </section>
  `,
  styles: `
    .login { max-width: 420px; margin: 0 auto; display: grid; gap: 16px; }
    .stat-row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin-bottom: 20px; }
    .mini { padding: 14px; text-align: center; }
    .mini strong { display: block; font-size: 1.6rem; color: var(--primary); }
    .mini span { color: var(--muted); font-size: .85rem; }
    .toolbar { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin: 16px 0; }
    .toolbar select { width: auto; }
    .list { display: grid; gap: 12px; }
    .row { padding: 0; }
    .row summary { display: flex; gap: 14px; align-items: center; flex-wrap: wrap; padding: 16px 20px; cursor: pointer; }
    .detail { padding: 0 20px 20px; border-top: 1px solid var(--border); }
    dl { display: grid; grid-template-columns: 140px 1fr; gap: 6px 12px; margin: 16px 0; }
    dt { color: var(--muted); } dd { margin: 0; }
    .msg { white-space: pre-wrap; background: var(--bg-alt); padding: 12px; border-radius: 8px; color: var(--text); }
    .edit { display: flex; gap: 10px; flex-wrap: wrap; }
    .edit select { width: auto; } .edit input { flex: 1; min-width: 200px; }
    .badge { font-size: .72rem; font-weight: 700; padding: 3px 10px; border-radius: 99px; background: #e8eefb; color: var(--primary); }
    .badge[data-s='NEW'] { background: #fff3d6; color: #8a5a00; }
    .badge[data-s='WON'] { background: #dcf5e6; color: #1a7f45; }
    .badge[data-s='CLOSED'] { background: #eee; color: #666; }
    .btn-danger { background: #d93025; color: #fff; }
    @media (max-width: 700px) { .stat-row { grid-template-columns: repeat(2, 1fr); } dl { grid-template-columns: 1fr; } }
  `,
})
export class Admin {
  private readonly http = inject(HttpClient);

  protected readonly statuses: Status[] = ['NEW', 'CONTACTED', 'QUOTED', 'WON', 'CLOSED'];
  protected readonly authed = signal(false);
  protected readonly loading = signal(false);
  protected readonly error = signal('');
  protected readonly rows = signal<EnquiryRow[]>([]);
  protected readonly stats = signal<Stats | null>(null);
  protected readonly filter = signal<string>('');
  protected readonly page = signal(0);
  protected readonly totalPages = signal(0);
  protected keyInput = '';
  private key = '';

  constructor() {
    try {
      const saved = sessionStorage.getItem(KEY_STORE);
      if (saved) {
        this.key = saved;
        this.authed.set(true);
        this.load(0);
      }
    } catch {
      /* storage unavailable */
    }
  }

  protected async login(): Promise<void> {
    this.key = this.keyInput.trim();
    if (!this.key) return;
    await this.load(0);
    if (!this.error()) {
      this.authed.set(true);
      try { sessionStorage.setItem(KEY_STORE, this.key); } catch { /* ignore */ }
    }
  }

  protected logout(): void {
    this.key = '';
    this.keyInput = '';
    this.authed.set(false);
    this.rows.set([]);
    this.stats.set(null);
    try { sessionStorage.removeItem(KEY_STORE); } catch { /* ignore */ }
  }

  protected async load(page: number): Promise<void> {
    this.loading.set(true);
    this.error.set('');
    try {
      const status = this.filter() ? `&status=${this.filter()}` : '';
      const [list, stats] = await Promise.all([
        firstValueFrom(this.http.get<PageResponse>(`${API_URL}/api/enquiries?page=${page}&size=20${status}`, { headers: this.headers() })),
        firstValueFrom(this.http.get<Stats>(`${API_URL}/api/enquiries/stats`, { headers: this.headers() })),
      ]);
      this.rows.set(list.content);
      this.page.set(list.page);
      this.totalPages.set(list.totalPages);
      this.stats.set(stats);
    } catch (e) {
      this.handle(e);
    } finally {
      this.loading.set(false);
    }
  }

  protected async save(e: EnquiryRow, status: string, notes: string): Promise<void> {
    try {
      const updated = await firstValueFrom(
        this.http.patch<EnquiryRow>(`${API_URL}/api/enquiries/${e.id}/status`, { status, adminNotes: notes }, { headers: this.headers() }),
      );
      this.rows.update((rs) => rs.map((r) => (r.id === e.id ? updated : r)));
      this.refreshStats();
    } catch (err) {
      this.handle(err);
    }
  }

  protected async remove(e: EnquiryRow): Promise<void> {
    if (!confirm(`Delete enquiry #${e.id} from ${e.name}? This cannot be undone.`)) return;
    try {
      await firstValueFrom(this.http.delete(`${API_URL}/api/enquiries/${e.id}`, { headers: this.headers() }));
      this.rows.update((rs) => rs.filter((r) => r.id !== e.id));
      this.refreshStats();
    } catch (err) {
      this.handle(err);
    }
  }

  protected digits(phone: string): string {
    return phone.replace(/\D/g, '');
  }

  private async refreshStats(): Promise<void> {
    try {
      this.stats.set(await firstValueFrom(this.http.get<Stats>(`${API_URL}/api/enquiries/stats`, { headers: this.headers() })));
    } catch { /* ignore */ }
  }

  private headers(): HttpHeaders {
    return new HttpHeaders({ 'X-Admin-Key': this.key });
  }

  private handle(e: unknown): void {
    if (e instanceof HttpErrorResponse) {
      if (e.status === 401) {
        this.error.set('Wrong admin key.');
        this.logout();
      } else if (e.status === 0) {
        this.error.set('Cannot reach the server. It may be waking up, so try again in a minute.');
      } else {
        this.error.set(e.error?.message ?? `Error ${e.status}`);
      }
    } else {
      this.error.set('Something went wrong.');
    }
  }
}

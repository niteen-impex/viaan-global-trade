// Copyright (c) 2026 Viaan Global Trade. All rights reserved.

import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SITE } from '../../site.config';

@Component({
  selector: 'app-connect',
  imports: [FormsModule],
  template: `
    <section class="page-hero">
      <div class="container">
        <h1>Connect With Us</h1>
        <p>Follow {{ site.company }} for shipment updates, new products and trade-fair news — or message us directly.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="social-grid">
          @for (s of site.social; track s.name) {
            <a class="social-card" [href]="s.url" target="_blank" rel="noopener" [style.--brand]="s.color">
              <span class="social-icon">
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path [attr.d]="s.icon" fill="currentColor" /></svg>
              </span>
              <span class="social-body">
                <strong>{{ s.name }}</strong>
                <span class="handle">{{ s.handle }}</span>
                <span class="desc">{{ s.description }}</span>
              </span>
              <span class="social-cta">Follow →</span>
            </a>
          }
        </div>
      </div>
    </section>

    <section class="section alt">
      <div class="container two-col">
        <div class="card">
          <h2>Share our page</h2>
          <p>Know a buyer or supplier who should meet us? Share our website in one tap.</p>
          <div class="share-row">
            <a class="btn btn-whatsapp" [href]="shareLinks.whatsapp" target="_blank" rel="noopener">WhatsApp</a>
            <a class="btn" style="background:#0A66C2;color:#fff" [href]="shareLinks.linkedin" target="_blank" rel="noopener">LinkedIn</a>
            <a class="btn" style="background:#1877F2;color:#fff" [href]="shareLinks.facebook" target="_blank" rel="noopener">Facebook</a>
            <a class="btn" style="background:#111;color:#fff" [href]="shareLinks.x" target="_blank" rel="noopener">X</a>
            <button type="button" class="btn btn-ghost-dark" (click)="copy()">{{ copied() ? 'Copied ✓' : 'Copy link' }}</button>
          </div>
        </div>

        <div class="card">
          <h2>Get trade updates</h2>
          <p>Monthly price trends, new product launches and shipping schedules. No spam.</p>
          @if (subscribed()) {
            <p class="ok-text">✅ Thanks! Your email app is open — just press send to subscribe.</p>
          } @else {
            <form class="subscribe" (ngSubmit)="subscribe()">
              <input type="email" name="email" [(ngModel)]="email" required placeholder="you@company.com" aria-label="Email address" />
              <button type="submit" class="btn btn-primary">Subscribe</button>
            </form>
          }
        </div>
      </div>
    </section>
  `,
})
export class Connect {
  protected readonly site = SITE;
  protected readonly copied = signal(false);
  protected readonly subscribed = signal(false);
  protected email = '';

  private readonly pageUrl = typeof window !== 'undefined' ? window.location.origin : '';
  private readonly shareText = `${SITE.company} — ${SITE.tagline}`;

  protected readonly shareLinks = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(this.shareText + ' ' + this.pageUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(this.pageUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(this.pageUrl)}`,
    x: `https://x.com/intent/post?text=${encodeURIComponent(this.shareText)}&url=${encodeURIComponent(this.pageUrl)}`,
  };

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.pageUrl);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      /* clipboard not available */
    }
  }

  protected subscribe(): void {
    if (!/^\S+@\S+\.\S+$/.test(this.email)) return;
    const subject = encodeURIComponent('Subscribe me to trade updates');
    const body = encodeURIComponent(`Please add ${this.email} to your trade updates list.`);
    window.location.href = `mailto:${this.site.email}?subject=${subject}&body=${body}`;
    this.subscribed.set(true);
  }
}

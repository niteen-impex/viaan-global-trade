// Copyright (c) 2026 Viaan Global Trade. All rights reserved.

import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SITE } from '../../site.config';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="topbar">
      <div class="container topbar-inner">
        <a [href]="'tel:' + site.phone.replaceAll(' ', '')">📞 {{ site.phone }}</a>
        <a [href]="'mailto:' + site.email">✉️ {{ site.email }}</a>
        <span class="hide-sm">🕘 {{ site.hours }}</span>
      </div>
    </div>
    <header class="navbar">
      <div class="container nav-inner">
        <a routerLink="/" class="brand" (click)="open.set(false)">
          <img src="favicon.svg" alt="" width="36" height="36" />
          <span class="brand-lockup">
            <span class="brand-name">{{ brandName }}</span>
            <span class="brand-descriptor">{{ brandDescriptor }}</span>
          </span>
        </a>

        <button
          class="menu-btn"
          type="button"
          [attr.aria-expanded]="open()"
          aria-controls="primary-navigation"
          [attr.aria-label]="open() ? 'Close navigation menu' : 'Open navigation menu'"
          (click)="open.set(!open())"
        >
          <span aria-hidden="true">{{ open() ? '✕' : '☰' }}</span>
        </button>

        <nav id="primary-navigation" [class.show]="open()">
          @for (link of links; track link.path) {
            <a
              [routerLink]="link.path"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: link.path === '/' }"
              (click)="open.set(false)"
              >{{ link.label }}</a
            >
          }
          <a routerLink="/enquiry" class="btn btn-primary nav-cta" (click)="open.set(false)">Get a Quote</a>
        </nav>
      </div>
    </header>
  `,
})
export class Header {
  protected readonly site = SITE;
  protected readonly brandName = SITE.company.split(' ')[0] ?? SITE.company;
  protected readonly brandDescriptor = SITE.company.split(' ').slice(1).join(' ');
  protected readonly open = signal(false);
  protected readonly links = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/products', label: 'Products' },
    { path: '/enquiry', label: 'Enquiry' },
    { path: '/connect', label: 'Connect' },
  ];
}

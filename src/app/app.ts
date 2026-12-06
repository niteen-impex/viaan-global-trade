// Copyright (c) 2026 Viaan Global Trade. All rights reserved.

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { SITE } from './site.config';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  template: `
    <app-header />
    <main>
      <router-outlet />
    </main>
    <app-footer />
    <a
      class="wa-float"
      [href]="'https://wa.me/' + site.whatsapp"
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      >💬</a
    >
  `,
})
export class App {
  protected readonly site = SITE;
}

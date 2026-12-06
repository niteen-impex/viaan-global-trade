// Copyright (c) 2026 Viaan Global Trade. All rights reserved.

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="section center" style="min-height: 50vh">
      <div class="container">
        <h1 style="font-size: 4rem; margin: 0">404</h1>
        <p>Sorry, that page doesn't exist.</p>
        <a routerLink="/" class="btn btn-primary">Back to Home</a>
      </div>
    </section>
  `,
})
export class NotFound {}

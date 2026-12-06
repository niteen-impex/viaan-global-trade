// Copyright (c) 2026 Viaan Global Trade. All rights reserved.

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../site.config';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <h4>{{ site.company }}</h4>
          <p>{{ site.tagline }}</p>
          <p class="muted">{{ site.iec }} · {{ site.gst }}</p>
        </div>
        <div>
          <h4>Quick links</h4>
          <a routerLink="/about">About us</a>
          <a routerLink="/products">Products</a>
          <a routerLink="/enquiry">Send enquiry</a>
          <a routerLink="/connect">Social media</a>
        </div>
        <div>
          <h4>Contact</h4>
          <p>{{ site.address }}</p>
          <a [href]="'tel:' + site.phone.replaceAll(' ', '')">{{ site.phone }}</a>
          <a [href]="'mailto:' + site.email">{{ site.email }}</a>
        </div>
        <div>
          <h4>Follow us</h4>
          <div class="footer-social">
            @for (s of site.social; track s.name) {
              <a [href]="s.url" target="_blank" rel="noopener" [attr.aria-label]="s.name" [title]="s.name">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path [attr.d]="s.icon" fill="currentColor" /></svg>
              </a>
            }
          </div>
        </div>
      </div>
      <div class="container copyright">Copyright (c) 2026 Viaan Global Trade. All rights reserved.</div>
    </footer>
  `,
})
export class Footer {
  protected readonly site = SITE;
}

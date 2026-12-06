// Copyright (c) 2026 Viaan Global Trade. All rights reserved.

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../site.config';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="container">
        <h1>About {{ site.company }}</h1>
        <p>A government-registered import &amp; export house built on quality, trust and on-time delivery.</p>
      </div>
    </section>

    <section class="section">
      <div class="container two-col">
        <div>
          <span class="eyebrow">Our story</span>
          <h2>Bridging producers and global buyers</h2>
          <p>
            {{ site.company }} started with a simple goal: make it easy for overseas buyers to source
            reliable, high-quality products from India — and for Indian businesses to import what they need
            without the paperwork headache.
          </p>
          <p>
            Today we work with certified farms, mills and artisan clusters, handling everything from sourcing
            and quality checks to packing, customs and freight.
          </p>
          <a routerLink="/enquiry" class="btn btn-primary">Work with us</a>
        </div>
        <div class="card">
          <h3>Registrations &amp; certifications</h3>
          <ul class="checks">
            <li>{{ site.iec }}</li>
            <li>{{ site.gst }}</li>
            <li>APEDA &amp; Spices Board registered</li>
            <li>FSSAI licensed</li>
            <li>ISO 9001:2015 quality management</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section alt">
      <div class="container grid-3">
        @for (v of values; track v.title) {
          <div class="card">
            <div class="card-icon">{{ v.icon }}</div>
            <h3>{{ v.title }}</h3>
            <p>{{ v.text }}</p>
          </div>
        }
      </div>
    </section>
  `,
})
export class About {
  protected readonly site = SITE;
  protected readonly values = [
    { icon: '🎯', title: 'Mission', text: 'Deliver consistent quality at fair prices with complete transparency.' },
    { icon: '👁️', title: 'Vision', text: 'Be the most trusted trade partner for buyers across 50 countries.' },
    { icon: '🤝', title: 'Values', text: 'Integrity, compliance, long-term relationships and responsiveness.' },
  ];
}

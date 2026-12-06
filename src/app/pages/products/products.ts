// Copyright (c) 2026 Viaan Global Trade. All rights reserved.

import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTS } from '../../site.config';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="container">
        <h1>Our Products</h1>
        <p>Export-grade products with full specifications, HS codes and flexible order quantities.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filters">
          @for (c of categories; track c) {
            <button
              type="button"
              class="chip"
              [class.active]="active() === c"
              [attr.aria-pressed]="active() === c"
              (click)="active.set(c)"
            >
              {{ c }}
            </button>
          }
        </div>

        <div class="product-tools">
          <label class="product-search">
            <span class="search-icon" aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search products"
              aria-label="Search products"
              [value]="search()"
              (input)="updateSearch($event)"
            />
          </label>
          <p class="result-count" aria-live="polite">
            {{ filtered().length }} {{ filtered().length === 1 ? 'product' : 'products' }}
          </p>
        </div>

        <div class="grid-4">
          @for (p of filtered(); track p.name) {
            <div class="card product">
              <div class="product-emoji">{{ p.emoji }}</div>
              <span class="tag">{{ p.category }}</span>
              <h3>{{ p.name }}</h3>
              <p>{{ p.description }}</p>
              <dl class="specs">
                <dt>MOQ</dt><dd>{{ p.moq }}</dd>
                <dt>HS Code</dt><dd>{{ p.hsCode }}</dd>
              </dl>
              <a routerLink="/enquiry" [queryParams]="{ product: p.name }" class="btn btn-primary btn-block">Enquire Now</a>
            </div>
          } @empty {
            <div class="card">
              <h3>No matching products</h3>
              <p>Try a different search or category.</p>
              <button type="button" class="btn btn-ghost-dark" (click)="clearFilters()">Clear filters</button>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Products {
  protected readonly categories = ['All', ...new Set(PRODUCTS.map((p) => p.category))];
  protected readonly active = signal('All');
  protected readonly search = signal('');
  protected readonly filtered = computed(() =>
    PRODUCTS.filter((p) => {
      const matchesCategory = this.active() === 'All' || p.category === this.active();
      const query = this.search().trim().toLowerCase();
      const matchesSearch = !query || `${p.name} ${p.category} ${p.description} ${p.hsCode}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    }),
  );

  protected updateSearch(event: Event): void {
    const target = event.target;
    if (target instanceof HTMLInputElement) this.search.set(target.value);
  }

  protected clearFilters(): void {
    this.active.set('All');
    this.search.set('');
  }
}

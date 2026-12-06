import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { PRODUCTS, SITE } from '../../site.config';
import { API_URL } from '../../api.config';

type Status = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-enquiry',
  imports: [ReactiveFormsModule],
  templateUrl: './enquiry.html',
})
export class Enquiry {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly route = inject(ActivatedRoute);

  protected readonly site = SITE;
  protected readonly products = PRODUCTS.map((p) => p.name);
  protected readonly enquiryTypes = ['Export (buy from us)', 'Import (source for me)', 'Sample request', 'Partnership / Agent', 'Other'];
  protected readonly incoterms = ['FOB', 'CIF', 'CNF / CFR', 'EXW', 'DDP', 'Not sure'];
  protected readonly units = ['MT', 'KG', 'Pieces', 'Containers (20ft)', 'Containers (40ft)'];

  protected readonly status = signal<Status>('idle');
  protected readonly errorMsg = signal('');
  protected readonly slow = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    company: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[+\d\s()-]{7,20}$/)]],
    country: ['', Validators.required],
    enquiryType: [this.enquiryTypes[0], Validators.required],
    product: [this.route.snapshot.queryParamMap.get('product') ?? '', Validators.required],
    quantity: [''],
    unit: ['MT'],
    destinationPort: [''],
    incoterm: ['FOB'],
    message: ['', [Validators.required, Validators.minLength(10)]],
    consent: [false, Validators.requiredTrue],
    botcheck: [''], // honeypot — real users never fill this
  });

  protected invalid(name: string): boolean {
    const c = this.form.get(name);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  protected async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    if (v.botcheck) return;

    const summary = [
      `Name: ${v.name}`,
      `Company: ${v.company || '-'}`,
      `Email: ${v.email}`,
      `Phone: ${v.phone}`,
      `Country: ${v.country}`,
      `Enquiry type: ${v.enquiryType}`,
      `Product: ${v.product}`,
      `Quantity: ${v.quantity || '-'} ${v.quantity ? v.unit : ''}`,
      `Destination port: ${v.destinationPort || '-'}`,
      `Incoterm: ${v.incoterm}`,
      '',
      v.message,
    ].join('\n');

    this.status.set('sending');
    this.slow.set(false);
    // The free server sleeps when idle; tell the visitor if waking it takes a while.
    const slowTimer = setTimeout(() => this.slow.set(true), 6000);
    try {
      await firstValueFrom(this.http.post<{ id: number; message: string }>(`${API_URL}/api/enquiries`, v));
      this.status.set('success');
      this.form.reset();
    } catch (e) {
      // Backend unreachable → fall back to email so the enquiry is never lost.
      if (e instanceof HttpErrorResponse && e.status === 0) {
        const subject = encodeURIComponent(`Enquiry: ${v.product} — ${v.name}`);
        window.location.href = `mailto:${this.site.email}?subject=${subject}&body=${encodeURIComponent(summary)}`;
        this.status.set('success');
        return;
      }
      const body = e instanceof HttpErrorResponse ? e.error : null;
      const fields = body?.fieldErrors ? Object.keys(body.fieldErrors).join(', ') : '';
      this.errorMsg.set((body?.message ?? 'Something went wrong') + (fields ? `: ${fields}` : ''));
      this.status.set('error');
    } finally {
      clearTimeout(slowTimer);
      this.slow.set(false);
    }
  }

  protected whatsappLink(): string {
    const v = this.form.getRawValue();
    const text = `Hello ${this.site.company}, I'd like a quote for ${v.product || 'your products'}${v.quantity ? ` (${v.quantity} ${v.unit})` : ''}.`;
    return `https://wa.me/${this.site.whatsapp}?text=${encodeURIComponent(text)}`;
  }

  protected newEnquiry(): void {
    this.status.set('idle');
  }
}

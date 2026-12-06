// Copyright (c) 2026 Viaan Global Trade. All rights reserved.

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTS, SITE } from '../../site.config';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class Home {
  protected readonly site = SITE;
  protected readonly featured = PRODUCTS.slice(0, 4);

  protected readonly stats = [
    { value: '25+', label: 'Countries served' },
    { value: '1,200+', label: 'Containers shipped' },
    { value: '15 yrs', label: 'Trade experience' },
    { value: '98%', label: 'On-time delivery' },
  ];

  protected readonly services = [
    { icon: '📦', title: 'Export Sourcing', text: 'Verified suppliers, quality inspection and competitive FOB / CIF pricing.' },
    { icon: '🚢', title: 'Import Services', text: 'Sourcing abroad, customs clearance and door delivery inside India.' },
    { icon: '📑', title: 'Documentation', text: 'Invoice, packing list, COO, phytosanitary, FSSAI, APEDA & more.' },
    { icon: '🔍', title: 'Quality Control', text: 'Pre-shipment inspection with SGS / third-party lab reports on request.' },
    { icon: '🧾', title: 'Flexible Payments', text: 'LC at sight, CAD and advance TT options for trusted buyers.' },
    { icon: '🌍', title: 'Global Logistics', text: 'FCL, LCL and air freight through partner forwarders worldwide.' },
  ];

  protected readonly steps = [
    { n: 1, title: 'Send enquiry', text: 'Tell us the product, quantity and destination port.' },
    { n: 2, title: 'Get quotation', text: 'Receive price, specs and samples within 24–48 hours.' },
    { n: 3, title: 'Confirm order', text: 'Sign the proforma invoice and arrange payment terms.' },
    { n: 4, title: 'Ship & track', text: 'We inspect, pack, clear customs and share tracking.' },
  ];
}

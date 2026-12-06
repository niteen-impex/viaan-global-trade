// Copyright (c) 2026 Viaan Global Trade. All rights reserved.

/**
 * ONE PLACE TO EDIT YOUR BUSINESS DETAILS.
 * Change the values below and every page updates automatically.
 */
export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  color: string;
  icon: string; // SVG path (24x24 viewBox)
  description: string;
}

export const SITE = {
  company: 'Viaan Global Trade Exim',
  tagline: 'Connecting Indian quality with global markets',
  email: 'sales@viaanglobaltrade.com',
  phone: '+91 7709000000',
  whatsapp: '917709000000', // country code + number, digits only
  address: 'Global Trade Center, Pune - 411057',
  hours: 'Mon – Sat, 9:30 AM – 6:30 PM IST',
  iec: 'IEC: 0000000000', // Import Export Code — replace with yours
  gst: 'GSTIN: 27XXXXX0000X1ZX',

  /**
   * Enquiry form delivery.
   * 1. Create a free access key at https://web3forms.com (enter the email that should receive enquiries).
   * 2. Paste it below. Submissions are then emailed to you — no backend needed on Vercel.
   * If left empty, the form opens the visitor's email app instead.
   */
  web3formsAccessKey: '',

  social: <SocialLink[]>[
    {
      name: 'LinkedIn',
      handle: 'Viaan Global Trade Exim',
      url: 'https://www.linkedin.com/company/your-company',
      color: '#0A66C2',
      icon: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
      description: 'Company updates, trade news and partnership opportunities.',
    },
    {
      name: 'Facebook',
      handle: '@globaltradeexim',
      url: 'https://www.facebook.com/your-page',
      color: '#1877F2',
      icon: 'M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.62 23.1 24 18.1 24 12.07z',
      description: 'Shipment highlights, trade fair photos and customer stories.',
    },
    {
      name: 'Instagram',
      handle: '@globaltradeexim',
      url: 'https://www.instagram.com/your-handle',
      color: '#E4405F',
      icon: 'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z',
      description: 'Behind the scenes: sourcing, packing and quality checks.',
    },
    {
      name: 'X (Twitter)',
      handle: '@globaltradeexim',
      url: 'https://x.com/your-handle',
      color: '#111111',
      icon: 'M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z',
      description: 'Quick market updates and announcements.',
    },
    {
      name: 'YouTube',
      handle: 'Viaan Global Trade Exim',
      url: 'https://www.youtube.com/@your-channel',
      color: '#FF0000',
      icon: 'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z',
      description: 'Factory tours, product videos and export process explainers.',
    },
    {
      name: 'WhatsApp',
      handle: '+91 7709000000',
      url: 'https://wa.me/917709000000',
      color: '#25D366',
      icon: 'M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zM20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41z',
      description: 'Fastest way to reach our export desk for quotes and samples.',
    },
  ],
};

export interface Product {
  name: string;
  category: 'Agro' | 'Spices' | 'Textiles' | 'Handicrafts' | 'Industrial';
  emoji: string;
  description: string;
  moq: string;
  hsCode: string;
}

export const PRODUCTS: Product[] = [
  { name: 'Basmati Rice', category: 'Agro', emoji: '🌾', description: '1121 & Pusa varieties, steam / sella / raw.', moq: '1 x 20ft FCL', hsCode: '1006.30' },
  { name: 'Turmeric', category: 'Spices', emoji: '🟡', description: 'Fingers & powder, high curcumin, ASTA grade.', moq: '5 MT', hsCode: '0910.30' },
  { name: 'Black Pepper', category: 'Spices', emoji: '⚫', description: 'Malabar garbled 500–600 GL, steam sterilised.', moq: '2 MT', hsCode: '0904.11' },
  { name: 'Cotton Yarn', category: 'Textiles', emoji: '🧵', description: 'Combed & carded, Ne 20s–60s, ring spun.', moq: '10 MT', hsCode: '5205.11' },
  { name: 'Home Textiles', category: 'Textiles', emoji: '🛏️', description: 'Bed linen, towels and table covers, custom labels.', moq: '1,000 pcs', hsCode: '6302.31' },
  { name: 'Brass Handicrafts', category: 'Handicrafts', emoji: '🏺', description: 'Hand-crafted décor, lamps and gift items.', moq: '200 pcs', hsCode: '7418.10' },
  { name: 'Onions (Fresh)', category: 'Agro', emoji: '🧅', description: 'Nashik red & pink onions, 40–70 mm.', moq: '1 x 40ft reefer', hsCode: '0703.10' },
  { name: 'Granite Slabs', category: 'Industrial', emoji: '🪨', description: 'Polished slabs & tiles, multiple colours.', moq: '1 x 20ft FCL', hsCode: '6802.93' },
];

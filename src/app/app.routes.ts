// Copyright (c) 2026 Viaan Global Trade. All rights reserved.

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Global Trade Exim | Import & Export',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'about',
    title: 'About Us | Global Trade Exim',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'products',
    title: 'Products | Global Trade Exim',
    loadComponent: () => import('./pages/products/products').then((m) => m.Products),
  },
  {
    path: 'enquiry',
    title: 'Send an Enquiry | Global Trade Exim',
    loadComponent: () => import('./pages/enquiry/enquiry').then((m) => m.Enquiry),
  },
  {
    path: 'connect',
    title: 'Connect With Us | Global Trade Exim',
    loadComponent: () => import('./pages/connect/connect').then((m) => m.Connect),
  },
  {
    path: 'restrict/admin',
    title: 'Enquiries Admin | Global Trade Exim',
    loadComponent: () => import('./pages/admin/admin').then((m) => m.Admin),
  },
  {
    path: '**',
    title: 'Page Not Found | Global Trade Exim',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];

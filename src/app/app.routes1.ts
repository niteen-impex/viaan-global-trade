// Copyright (c) 2026 Viaan Global Trade. All rights reserved.

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Viaan Global Trade Exim | Import & Export',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'about',
    title: 'About Us | Viaan Global Trade Exim',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'products',
    title: 'Products | Viaan Global Trade Exim',
    loadComponent: () => import('./pages/products/products').then((m) => m.Products),
  },
  {
    path: 'enquiry',
    title: 'Send an Enquiry | Viaan Global Trade Exim',
    loadComponent: () => import('./pages/enquiry/enquiry').then((m) => m.Enquiry),
  },
  {
    path: 'connect',
    title: 'Connect With Us | Viaan Global Trade Exim',
    loadComponent: () => import('./pages/connect/connect').then((m) => m.Connect),
  },
  {
    path: '**',
    title: 'Page Not Found | Viaan Global Trade Exim',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];

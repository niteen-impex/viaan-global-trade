// Copyright (c) 2026 Viaan Global Trade. All rights reserved.

/**
 * Address of the Spring Boot backend.
 * After deploying on Render, paste your service URL into PRODUCTION_API_URL (no trailing slash).
 */
const PRODUCTION_API_URL = 'https://viaanglobaltrade.onrender.com';
const LOCAL_API_URL = 'http://localhost:8080';

const isLocal =
  typeof window !== 'undefined' && ['localhost', '127.0.0.1'].includes(window.location.hostname);

export const API_URL = isLocal ? LOCAL_API_URL : PRODUCTION_API_URL;

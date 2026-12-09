import axios from 'axios';

// ---------------------------------------------------------------------------
// API client configuration (Phase 1: prepared, not used by any component yet)
//
// The base URL is read from Vite environment variables so the same code can
// point at a dev API, a staging API, or production without changes:
//
//   .env.development  ->  VITE_API_BASE_URL=http://localhost:8000/api
//   .env.production   ->  VITE_API_BASE_URL=https://api.yourdomain.com
//
// Components never import this file directly for data today; they use the
// mock-backed service modules below, which mirror these call signatures so
// swapping to real endpoints later is a one-file change per module.
// ---------------------------------------------------------------------------

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
  withCredentials: true, // required later for Laravel Sanctum cookie auth
});

// In a later phase the request/response interceptors below are where
// Sanctum token refresh / error normalisation will live.
api.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject(err)
);

export default api;

import axios from 'axios';

/** Single Axios instance for the app. In dev, Vite proxies /api to NestJS. */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  timeout: 15_000,
});

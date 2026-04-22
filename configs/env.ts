export const APP_ENV: string = import.meta.env.VITE_APP_ENV || "development";

export const APP_DEBUG: string = import.meta.env.VITE_APP_DEBUG || "1";

export const BACKEND_API_URL: string = import.meta.env.VITE_BACKEND_API_URL || "https://127.0.0.1:8000/api";

export const BACKEND_HOST: string = import.meta.env.VITE_BACKEND_HOST || "https://127.0.0.1:8000";

export const API_TIMEOUT: number = import.meta.env.VITE_API_TIMEOUT || 30000;

export const API_RETRY_ATTEMPTS: number = import.meta.env.VITE_API_RETRY_ATTEMPTS || 1;

export const JWT_STORAGE_KEY: string = import.meta.env.VITE_JWT_STORAGE_KEY || "jwt_token_key";

export const JWT_REFRESH_KEY: string = import.meta.env.VITE_JWT_REFRESH_KEY || "jwt_refresh_token_key";

import { API_ENDPOINTS } from "@/configs/api-endpoints";
import {
  API_RETRY_ATTEMPTS,
  API_TIMEOUT,
  BACKEND_API_URL,
  JWT_REFRESH_KEY,
  JWT_STORAGE_KEY,
} from "@/configs/env";
import { ApiError } from "@/libs/utils";
import type { ApiResponse } from "@/types";
import { up } from "up-fetch";

type RetryContext = {
  response: Response | undefined;
  error: unknown;
  request: Request;
};

export abstract class BaseService {
  #requestPrefix: string;
  #backendUrl: string;
  #isRefreshing = false;
  #refreshPromise: Promise<string> | null = null;

  constructor(requestPrefix: string) {
    this.#backendUrl = BACKEND_API_URL;
    this.#requestPrefix = requestPrefix;
  }

  get backendUrl(): string {
    return this.#backendUrl;
  }

  get requestPrefix(): string {
    return this.#requestPrefix;
  }

  upfetch = up(fetch, () => ({
    baseUrl: this.#backendUrl + this.#requestPrefix,
    timeout: API_TIMEOUT,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    onRequest: (request: Request) => {
      const token = this.getToken();
      if (token && !this.#isPublicEndpoint(request.url)) {
        request.headers.set("Authorization", `Bearer ${token}`);
      } else {
        request.headers.delete("Authorization");
      }
    },
    retry: {
      attempts: API_RETRY_ATTEMPTS,
      delay: (context) =>
        Math.min(1000 * Math.pow(2, context.attempt - 1), 5000),
      when: (context: RetryContext): boolean => {
        const { response } = context;
        if (response) {
          return this.#retryStatus(response.status);
        }
        return false;
      },
    },
    onRetry: async (context: RetryContext): Promise<void> => {
      const { response, request } = context;
      if (response?.status === 401 && !this.#isPublicEndpoint(request.url)) {
        await this.#handleTokenRefresh(request);
      }
    },
    parseRejected: async (response: Response) => {
      const r = (await response.json()) as ApiResponse<null>;

      // if (response.status === 401 && !this.#isPublicEndpoint(response.url)) {
      //   this.#clearAuthTokens();
      //   window.location.href = "/sign-in";
      // }

      throw new ApiError(response.status, r);
    },
  }));

  #retryStatus(statusCode: number): boolean {
    return [401, 429, 500, 502, 503, 504].includes(statusCode);
  }

  async #handleTokenRefresh(request: Request): Promise<void> {
    try {
      const newToken = await this.#refreshToken();
      if (newToken) {
        request.headers.set("Authorization", `Bearer ${newToken}`);
      }
    } catch (error) {
      this.#clearAuthTokens();
      throw error;
    }
  }

  async #refreshToken(): Promise<string> {
    if (this.#isRefreshing && this.#refreshPromise) {
      return await this.#refreshPromise;
    }

    this.#isRefreshing = true;
    this.#refreshPromise = this.#performRefreshToken();

    try {
      const token = await this.#refreshPromise;
      return token;
    } finally {
      this.#isRefreshing = false;
      this.#refreshPromise = null;
    }
  }

  async #performRefreshToken(): Promise<string> {
    const refreshToken = localStorage.getItem(JWT_REFRESH_KEY);

    if (!refreshToken) {
      this.#clearAuthTokens();
      throw new Error("No refresh token available");
    }

    try {
      const response = await fetch(
        `${BACKEND_API_URL}/auth${API_ENDPOINTS.AUTH.REFRESH_TOKEN}`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ refreshToken }),
        },
      );

      const responseData = (await response.json()) as ApiResponse<{
        token: string;
        refreshToken?: string;
      }>;

      if (response.ok && responseData.data) {
        const { token, refreshToken: newRefreshToken } = responseData.data;

        localStorage.setItem(JWT_STORAGE_KEY, token);

        if (newRefreshToken) {
          localStorage.setItem(JWT_REFRESH_KEY, newRefreshToken);
        }

        return token;
      } else {
        this.#clearAuthTokens();
        window.location.href = "/sign-in";
        throw new ApiError(response.status, responseData);
      }
    } catch (error) {
      this.#clearAuthTokens();

      if (error instanceof ApiError) {
        window.location.href = "/sign-in";
      }

      throw error;
    }
  }

  #clearAuthTokens(): void {
    localStorage.removeItem(JWT_STORAGE_KEY);
    localStorage.removeItem(JWT_REFRESH_KEY);
  }

  #isPublicEndpoint(url: string): boolean {
    const publicEndpoints = [
      API_ENDPOINTS.AUTH.REQUEST_PREFIX + API_ENDPOINTS.AUTH.SIGN_IN,
      API_ENDPOINTS.AUTH.REQUEST_PREFIX + API_ENDPOINTS.AUTH.SIGN_UP,
      API_ENDPOINTS.AUTH.REQUEST_PREFIX + API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
      API_ENDPOINTS.AUTH.REQUEST_PREFIX + "/reset-password",
      API_ENDPOINTS.AUTH.REQUEST_PREFIX + API_ENDPOINTS.AUTH.REFRESH_TOKEN,
      API_ENDPOINTS.AUTH.REQUEST_PREFIX + API_ENDPOINTS.AUTH.CONFIRM_EMAIL,
    ];

    return publicEndpoints.some((endpoint) => url.includes(endpoint));
  }

  getToken(): string | null {
    return localStorage.getItem(JWT_STORAGE_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    this.#clearAuthTokens();
    window.location.href = "/sign-in";
  }
}

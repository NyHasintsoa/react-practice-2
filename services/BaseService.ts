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
}

export abstract class BaseService {
  #requestPrefix: string;
  #backendUrl: string;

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
      "Accept": "application/json",
      "Content-Type": "application/json",
    },
    onRequest: (request: Request) => {
      const token = this.getToken();
      if (token && this.#isPublicEndpoint(request.url)) {
        request.headers.set("Authorization", `Bearer ${token}`)
      } else {
        request.headers.delete("Authorization")
      }
    },
    retry: {
      attempts: API_RETRY_ATTEMPTS,
      delay: (context) => Math.min(1000 * Math.pow(2, context.attempt - 1), 5000),
      when: (context: RetryContext): boolean => {
        const { response } = context;
        if (response) {
          return this.#retryStatus(response.status)
        }
        return false;
      },
    },
    onRetry: async (context): Promise<void> => {
      const { response, request } = context;
      if (response) {
        this.#refreshToken(response, request)
      }
    },
    parseRejected: async (response: Response) => {
      const r = (await response.json() as ApiResponse<null>)

      throw new ApiError(response.status, r)
    },
  }));

  #retryStatus(statusCode: number): boolean {
    return [401, 429, 500].includes(statusCode)
  }

  async #refreshToken(response: Response, request: Request): Promise<void> {
    if (response.status === 401 && this.#isPublicEndpoint(response.url)) {
      const lastRefreshToken = localStorage.getItem(JWT_REFRESH_KEY)
      if (lastRefreshToken) {
        const { token } = await this.#performRefreshToken(lastRefreshToken);
        localStorage.setItem(JWT_STORAGE_KEY, token);
        request.headers.set("Authorization", `Bearer ${token}`);
      }
    }
  }

  async #performRefreshToken(refreshToken: string): Promise<{ token: string }> {
    const r = await fetch(`${BACKEND_API_URL}/auth${API_ENDPOINTS.AUTH.REFRESH_TOKEN}`, {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ refreshToken })
    })
    const responseData = await r.json() as ApiResponse<{ token: string }>;
    if (r.ok) {
      const { data } = responseData
      return data
    }

    localStorage.removeItem(JWT_STORAGE_KEY)
    localStorage.removeItem(JWT_REFRESH_KEY)
    window.location.href = "/sign-in"

    throw new ApiError(r.status, responseData)
  }

  #isPublicEndpoint(url: string): boolean {
    return ![
      API_ENDPOINTS.AUTH.REQUEST_PREFIX + API_ENDPOINTS.AUTH.SIGN_IN,
      API_ENDPOINTS.AUTH.REQUEST_PREFIX + API_ENDPOINTS.AUTH.SIGN_UP,
      API_ENDPOINTS.AUTH.REQUEST_PREFIX + API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
      API_ENDPOINTS.AUTH.REQUEST_PREFIX + "/reset-password",
      API_ENDPOINTS.AUTH.REQUEST_PREFIX + API_ENDPOINTS.AUTH.REFRESH_TOKEN,
      API_ENDPOINTS.AUTH.REQUEST_PREFIX + API_ENDPOINTS.AUTH.CONFIRM_EMAIL
    ].some((once) => url.includes(once))
  }

  getToken(): string | null {
    return localStorage.getItem(JWT_STORAGE_KEY)
  }

}
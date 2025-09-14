import {
  API_RETRY_ATTEMPTS,
  API_RETRY_DELAY,
  API_TIMEOUT,
  BACKEND_API_URL,
} from "@/configs/env";
import { up } from "up-fetch";

export class BaseService {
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
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    retry: {
      attempts: API_RETRY_ATTEMPTS,
      delay: API_RETRY_DELAY,
    },
  }));
}

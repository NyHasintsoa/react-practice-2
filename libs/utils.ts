import type { ApiResponse } from "@/types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const wait = (duration: number = 1000) => {
  return new Promise((resolve) => {
    window.setTimeout(resolve, duration);
  });
};

export function createArrayFromNumber(n: number): Array<unknown> {
  return Array.from({ length: n }, (_, i) => i);
}

export class ApiError extends Error {
  statusCode: number;
  data: ApiResponse<unknown>;

  constructor(statusCode: number, data: ApiResponse<unknown>) {
    super();
    this.statusCode = statusCode;
    this.data = data;
    super.message = data.message ?? "Erreur";
  }
}

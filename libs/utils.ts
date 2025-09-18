import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const wait = (duration: number = 1000) => {
  return new Promise((resolve,) => {
    window.setTimeout(resolve, duration);
  })
}
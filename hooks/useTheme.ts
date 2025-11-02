import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark" | "system";

const prefersDark = () => {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

const applyTheme = (appearance: Theme) => {
  const isDark =
    appearance === "dark" || (appearance === "system" && prefersDark());
  document.documentElement.setAttribute(
    "data-theme",
    isDark ? "dark" : "light",
  );
};

const mediaQuery = () => {
  if (typeof window === "undefined") {
    return null;
  }
  return window.matchMedia("(prefers-color-scheme: dark)");
};

const handleSystemThemeChange = () => {
  const currentAppearance = localStorage.getItem("appearance") as Theme;
  applyTheme(currentAppearance || "system");
};

export function initializeTheme() {
  const savedAppearance =
    (localStorage.getItem("appearance") as Theme) || "system";
  applyTheme(savedAppearance);
  mediaQuery()?.addEventListener("change", handleSystemThemeChange);
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("system");

  const updateTheme = useCallback((mode: Theme) => {
    setTheme(mode);
    localStorage.setItem("appearance", mode);
    applyTheme(mode);
  }, []);

  useEffect(() => {
    const savedAppearance = localStorage.getItem("appearance") as Theme | null;
    updateTheme(savedAppearance || "system");

    return () =>
      mediaQuery()?.removeEventListener("change", handleSystemThemeChange);
  }, [updateTheme]);

  return { theme, updateTheme } as const;
}

import type { Theme } from "@/hooks/useTheme";
import type { LucideIcon } from "lucide-react";

export type SettingsTabs = {
  name: string,
  icon: LucideIcon,
  tabName: string
}

export type ThemeTabs = {
  value: Theme,
  icon: LucideIcon,
  label: string
}
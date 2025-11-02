import type { Theme } from "@/hooks/useTheme";
import type { LucideIcon } from "lucide-react";

export type SettingsTabs = {
  name: string;
  icon: LucideIcon;
  tabName: string;
};

export interface NotificationItem {
  id: number;
  message: string;
  time: string;
  read: boolean;
}

export type ThemeTabs = {
  value: Theme;
  icon: LucideIcon;
  label: string;
};

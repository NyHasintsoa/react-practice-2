import type { RegisterOptions } from "react-hook-form";

export interface LinkIconItem {
  icon: LucideIcon;
  label: string;
  href: string;
}

export interface BreadcrumbItem {
  title: string;
  href: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  data: T;
}

export interface FormFieldOptions {
  name: string;
  type: string;
  placeholder?: string | undefined;
  label: string;
  rules?: RegisterOptions<FieldValues, string> | undefined;
}

export interface InputFieldOptions extends FormFieldOptions {
  [key: string]: unknown;
}

export interface UserInfo {
  id: string;
  email: string;
  fullName: string;
  roles: Array<string>;
  createdAt: string;
}

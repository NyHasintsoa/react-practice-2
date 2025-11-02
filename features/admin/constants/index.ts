import { LayoutGridIcon, Users2 } from "lucide-react";
import type { BreadcrumbItem, LinkIconItem, UserInfo } from "@/types";
import type { NotificationItem } from "@/features/admin/types";

export const navItems: Array<{
  name: string;
  links: LinkIconItem[];
}> = [
  {
    name: "Page",
    links: [
      { icon: LayoutGridIcon, label: "Dashboard", href: "/admin" },
      { icon: LayoutGridIcon, label: "Services", href: "/admin/services" },
    ],
  },
  {
    name: "Administration",
    links: [
      { icon: Users2, label: "Users", href: "/admin/users" },
      { icon: LayoutGridIcon, label: "Others", href: "/admin/others" },
    ],
  },
];

export const notificationList: Array<NotificationItem> = [
  {
    id: 1,
    message: "New service deployment completed",
    time: "5 mins ago",
    read: false,
  },
  {
    id: 2,
    message: "Database backup successful",
    time: "1 hour ago",
    read: false,
  },
  {
    id: 3,
    message: "API response time increased",
    time: "2 hours ago",
    read: true,
  },
];

export const userInfo: UserInfo = {
  id: "56c3c5b1-8a46-41c2-b34a-6a383e2e869d",
  email: "admin@domain.com",
  fullName: "Admin User",
  roles: ["ROLE_USER", "ROLE_ADMIN"],
  createdAt: "2025-09-04T19:26:57.387+00:00",
};

export const dashboardBreadcrumbs: BreadcrumbItem[] = [
  { title: "Dashboard", href: "#" },
  { title: "Overview", href: "#" },
];

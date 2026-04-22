import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  /** Main Routes */
  layout("routes/home/layout.tsx", [
    index("routes/home/home.tsx"),
    route("about", "routes/home/about.tsx"),
    route("contact", "routes/home/contact.tsx"),
  ]),

  layout("routes/blog/layout.tsx", [
    route("/blog", "routes/blog/home.tsx"),
  ]),

  /** Authentication Routes */
  layout("routes/auth/layout.tsx", [
    route("sign-in", "routes/auth/sign-in.tsx"),
    route("sign-up", "routes/auth/sign-up.tsx"),
    route("forgot-password", "routes/auth/forgot-password.tsx"),
    route("password-update/:token", "routes/auth/password-update.tsx"),
  ]),

  layout("routes/payment/layout.tsx", [
    route("/payment/checkout", "routes/payment/checkout.tsx"),
  ]),

  layout("routes/order/layout.tsx", [
    route("order/invoice", "routes/order/invoice.tsx"),
  ]),

  /** Administration Routes */
  layout("routes/admin/layout.tsx", [
    route("admin", "routes/admin/dashboard.tsx"),
    route("admin/services", "routes/admin/services.tsx"),
    route("admin/settings", "routes/admin/settings.tsx"),

    /** Users */
    route("admin/users", "routes/admin/users/list.tsx"),
  ]),
] satisfies RouteConfig;

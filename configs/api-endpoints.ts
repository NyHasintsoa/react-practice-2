export const API_ENDPOINTS = {
  AUTH: {
    REQUEST_PREFIX: "/auth",
    SIGN_IN: "/sign-in",
    SIGN_UP: "/sign-up",
    FORGOT_PASSWORD: "/forgot-password",
    RESET_PASSWORD: (token: string) => `/reset-password/${token}`,
    REFRESH_TOKEN: "/refresh",
    LOGOUT: "/logout",
    ME: "/me",
    CONFIRM_EMAIL: "/confirm-email",
    PROFILE: "/profile",
  },
  TEST: {
    MAIN: "/test",
    SECURED: "/security-test",
  },
};

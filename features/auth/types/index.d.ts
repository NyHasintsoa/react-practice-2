import type { UserInfo } from "@/types";

export interface SignInResponse {
  token: string;
  refreshToken: string | null;
  userInfoResponse: UserInfo;
}

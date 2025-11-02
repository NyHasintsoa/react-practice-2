import { API_ENDPOINTS } from "@/configs/api-endpoints";
import { BaseService } from "@/services/BaseService";
import type { ApiResponse, UserInfo } from "@/types";
import type { FieldValues } from "react-hook-form";
import type { SignInResponse } from "../types";
import { wait } from "@/libs/utils";

class AuthService extends BaseService {
  constructor() {
    super(API_ENDPOINTS.AUTH.REQUEST_PREFIX);
  }

  async signIn(data: FieldValues): Promise<ApiResponse<SignInResponse>> {
    await wait();

    return this.upfetch(API_ENDPOINTS.AUTH.SIGN_IN, {
      method: "POST",
      body: data,
    }) as Promise<ApiResponse<SignInResponse>>;
  }

  async signUp(data: FieldValues): Promise<ApiResponse<null>> {
    await wait();

    return this.upfetch(API_ENDPOINTS.AUTH.SIGN_UP, {
      method: "POST",
      body: data,
    }) as Promise<ApiResponse<null>>;
  }

  async logout(): Promise<ApiResponse<null>> {
    await wait();

    return this.upfetch(API_ENDPOINTS.AUTH.LOGOUT, {
      method: "POST",
    }) as Promise<ApiResponse<null>>;
  }

  getConnectedUser(): Promise<ApiResponse<UserInfo>> {
    return this.upfetch(API_ENDPOINTS.AUTH.ME, {
      method: "GET",
    }) as Promise<ApiResponse<UserInfo>>;
  }

  async forgotPassword(data: FieldValues): Promise<ApiResponse<string>> {
    await wait();

    return this.upfetch(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, {
      method: "POST",
      body: data,
    }) as Promise<ApiResponse<string>>;
  }

  async updatePassword(
    token: string,
    data: FieldValues,
  ): Promise<ApiResponse<null>> {
    await wait();

    return this.upfetch(API_ENDPOINTS.AUTH.RESET_PASSWORD(token), {
      method: "POST",
      body: data,
    }) as Promise<ApiResponse<null>>;
  }
}

export const authService: AuthService = new AuthService();

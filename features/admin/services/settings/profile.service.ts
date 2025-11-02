import { API_ENDPOINTS } from "@/configs/api-endpoints";
import { wait } from "@/libs/utils";
import { BaseService } from "@/services/BaseService";
import type { ApiResponse, UserInfo } from "@/types";
import type { FieldValues } from "react-hook-form";

class ProfileService extends BaseService {
  constructor() {
    super(API_ENDPOINTS.AUTH.REQUEST_PREFIX);
  }

  async updateProfileUser(data: FieldValues): Promise<ApiResponse<UserInfo>> {
    await wait();

    return this.upfetch(API_ENDPOINTS.AUTH.PROFILE, {
      method: "PUT",
      body: data,
    }) as Promise<ApiResponse<UserInfo>>;
  }

}

export const profileService: ProfileService = new ProfileService();
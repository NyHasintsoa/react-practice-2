import { API_ENDPOINTS } from "@/configs/api-endpoints";
import { BaseService } from "@/services/BaseService";

class AuthService extends BaseService {
  constructor() {
    super(API_ENDPOINTS.AUTH.REQUEST_PREFIX);
  }

  signIn(): void {}
}

export const authService: AuthService = new AuthService();

import { JWT_REFRESH_KEY, JWT_STORAGE_KEY } from "@/configs/env";
import { authService } from "@/features/auth/services";
import { wait, type ApiError } from "@/libs/utils";
import { useAccountStore } from "@/store";
import { useCallback } from "react";
import type { FieldValues } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export enum AuthStatus {
  Unknown,
  Authenticated,
  Guest,
}

function useAuth() {
  const { account, setAccount } = useAccountStore();
  const navigate = useNavigate();

  let status = AuthStatus.Unknown;
  switch (account) {
    case null:
      status = AuthStatus.Guest;
      break;
    case undefined:
      status = AuthStatus.Unknown;
      break;
    default:
      status = AuthStatus.Authenticated;
      break;
  }

  const handleError = useCallback(
    (error: unknown) => {
      localStorage.removeItem(JWT_STORAGE_KEY);
      localStorage.removeItem(JWT_REFRESH_KEY);
      setAccount(null);
      const { message } = error as ApiError;
      toast.error(message);
    },
    [setAccount],
  );

  const login = useCallback(
    async (data: FieldValues): Promise<void> => {
      try {
        const {
          data: resData,
          message,
          success,
        } = await authService.signIn(data);
        if (success && resData) {
          setAccount(resData.userInfoResponse);
          localStorage.setItem(JWT_STORAGE_KEY, resData.token);
          if (resData.refreshToken)
            localStorage.setItem(JWT_REFRESH_KEY, resData.refreshToken);
          toast.success(message);
          navigate("/");
        }
      } catch (error) {
        handleError(error);
      }
    },
    [handleError, setAccount, navigate],
  );

  const logout = useCallback((): void => {
    toast.promise(
      async () => {
        try {
          const { success } = await authService.logout();
          if (success) {
            navigate("/");
            await wait(100);
            localStorage.removeItem(JWT_STORAGE_KEY);
            localStorage.removeItem(JWT_REFRESH_KEY);
            setAccount(null);
          }
        } catch (error) {
          handleError(error);
        }
      },
      {
        loading: "déconnexion en cours",
        error: "Erreur lors de la déconnexion",
        success: "Décconnexion réussi",
      },
    );
  }, [setAccount, handleError, navigate]);

  const signUp = useCallback(
    async (data: FieldValues): Promise<void> => {
      try {
        const { message, success } = await authService.signUp(data);
        if (success) {
          toast.success(message);
        }
      } catch (error) {
        handleError(error);
      }
    },
    [handleError],
  );

  const authenticate = useCallback(async (): Promise<void> => {
    try {
      const { success, data } = await authService.getConnectedUser();
      if (success && data) setAccount(data);
      else setAccount(null);
    } catch {
      setAccount(null);
    }
  }, [setAccount]);

  return {
    login,
    signUp,
    logout,
    authenticate,
    setAccount,
    account,
    status,
    isAuthenticated: account != null,
  };
}

export { useAuth };

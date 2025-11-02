import { UserRoles } from "@/configs/enums";
import { useAuth } from "./useAuth";

function useAccount() {
  const { account } = useAuth();

  if (!account) {
    throw new Error("User is not Authenticated !");
  }

  return {
    account,
    // isAdmin: account.roles.includes(UserRoles.ROLE_ADMIN)
    isAdmin: account.roles.includes(UserRoles.ROLE_USER),
  };
}

export { useAccount };

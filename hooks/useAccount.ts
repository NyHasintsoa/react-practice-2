import { UserRoles } from "@/configs/enums";
import { useAuth } from "./useAuth";

function useAccount() {
  const { account, setAccount } = useAuth();

  if (!account) {
    throw new Error("User is not Authenticated !");
  }

  return {
    account,
    setAccount,
    // isAdmin: account.roles.includes(UserRoles.ROLE_ADMIN)
    isAdmin: account.roles.includes(UserRoles.ROLE_USER),
  };
}

export { useAccount };

import { useAuth } from "@/hooks/useAuth";
import { useInitials } from "@/hooks/useInitials";
import { cn } from "@/libs/utils";
import type { UserInfo } from "@/types";
import { LogOut, Settings } from "lucide-react";
import { Link } from "react-router";

function UserProfileDropdown({
  user,
  className,
}: {
  user: UserInfo;
  className?: string;
}) {
  const { logout } = useAuth();
  const getInitials = useInitials();

  return (
    <div className={cn("dropdown dropdown-end", className)}>
      <label
        tabIndex={0}
        className="w-8 md:w-10 h-8 md:h-10 bg-primary text-primary-content font-bold flex size-full items-center justify-center rounded-full cursor-pointer select-none"
      >
        {getInitials(user.fullName)}
      </label>
      <ul
        tabIndex={0}
        className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
      >
        <li>
          <Link to="/admin/settings">
            <Settings size={16} />
            Settings
          </Link>
        </li>
        <li className="hover:bg-red-500/40 rounded-md">
          <button type="button" onClick={logout}>
            <LogOut size={16} />
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
}

export default UserProfileDropdown;

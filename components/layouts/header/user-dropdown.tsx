import { Link } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { LogOut, User2, UserCircle, UserStar } from "lucide-react";

function UserDropdown() {
  const { isAuthenticated, logout, account } = useAuth();

  return (
    <>
      {isAuthenticated ? (
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <User2 className="h-5 w-5" />
          </label>
          <ul
            tabIndex={0}
            className="menu menu-compact dropdown-content shadow border border-slate-300 bg-base-100 rounded-box w-52"
          >
            <div className="py-2 px-3.5 mb-2 border-b border-gray-400">
              <span className="font-medium text-gray-800 dark:text-neutral-300">
                {account?.fullName}
              </span>
              <p className="text-sm text-gray-500 dark:text-neutral-500">
                {account?.email}
              </p>
            </div>
            <li>
              <Link to={"/admin"}>
                <UserStar className="shrink-0 mt-0.5 size-4" />
                Admin
              </Link>
            </li>
            <li>
              <Link to={"item.href"}>
                <User2 className="shrink-0 mt-0.5 size-4" />
                Profile
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="hover:bg-red-500/40"
                onClick={logout}
              >
                <LogOut className="shrink-0 mt-0.5 size-4" />
                Log out
              </button>
            </li>
          </ul>
        </div>
      ) : (
        <Link to="/sign-in" className="btn btn-sm btn-outline btn-primary mb-0">
          <UserCircle className="sm:me-2" />
          <span className="hidden sm:inline">Se connecter</span>
        </Link>
      )}
    </>
  );
}

export default UserDropdown;

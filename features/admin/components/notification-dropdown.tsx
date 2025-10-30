import { notificationList as notifications } from "@/features/admin/constants";
import { cn } from "@/libs/utils";
import { Bell, CheckCheck, Settings } from "lucide-react";
import NotificationDropdownItem from "./notification-dropdown-item";

function NotificationDropdown({ className }: { className?: string }) {
  return (
    <>
      <div className={cn("dropdown", className)}>
        <label tabIndex={0} className="btn btn-ghost btn-circle">
          <div className="indicator">
            <span className="w-5 h-5 flex justify-center items-center">
              <Bell size={18} />
            </span>
            {notifications.filter((n) => !n.read).length > 0 && (
              <span className="badge badge-xs badge-primary indicator-item">
                {notifications.filter((n) => !n.read).length}
              </span>
            )}
          </div>
        </label>
        <div
          className="m-0 fixed shadow rounded-box dropdown-content w-full sm:w-96 transition-[opacity,margin] duration opacity-0 z-10 bg-white border-t border-gray-200 sm:border-t-0 rounded-lg sm:shadow-sm dark:bg-neutral-900 dark:border-neutral-700 block"
          role="menu"
          tabIndex={-1}
        >
          {/* Header */}
          <div className="px-5 pt-3 flex justify-between items-center border-b border-gray-200 dark:border-neutral-800">
            {/* Nav Tab */}
            <nav className="flex gap-1">
              <button
                type="button"
                className="px-2 py-1.5 mb-2 relative inline-flex justify-center items-center gap-x-2 hover:bg-gray-100 text-gray-500 hover:text-gray-800 text-sm rounded-lg disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-gray-100 after:absolute after:-bottom-2 after:inset-x-2 after:z-10 after:h-0.5 after:pointer-events-none dark:hs-tab-active:text-neutral-200 dark:hs-tab-active:after:bg-neutral-400 dark:text-neutral-500 dark:hover:text-neutral-300 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700 active"
              >
                Notifications
              </button>
            </nav>
            {/* End Nav Tab */}
            {/* Notifications Button Icon */}
            <div className="relative inline-block mb-3">
              <a
                href="#"
                className="size-7 inline-flex justify-center items-center gap-x-2 rounded-sm border border-[#0000] text-gray-500 hover:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-gray-100 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800"
              >
                <Settings className="shrink-0 size-4" />
              </a>
            </div>
            {/* End Notifications Button Icon */}
          </div>
          {/* End Header */}
          {/* Tab Content */}
          <div>
            <div className="h-96 overflow-y-auto overflow-hidden y0qzi bxgd5 n3xnc dark:[&::-webkit-scrollbar-track]:bg-neutral-700 dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500">
              <ul className="divide-y divide-gray-200 dark:divide-neutral-800">
                {notifications.map((notification, index) => (
                  <NotificationDropdownItem
                    notification={notification}
                    key={index}
                  />
                ))}
              </ul>
              {/* End List Group */}
            </div>
            {/* Footer */}
            <div className="text-center border-t border-gray-200 dark:border-neutral-800">
              <a
                className="p-4 flex justify-center items-center gap-x-2 text-sm text-gray-500 font-bold rounded-b-lg hover:text-primary focus:outline-hidden focus:text-primary"
                href="#"
              >
                <CheckCheck className="shrink-0 size-4" />
                Mark all as read
              </a>
            </div>
            {/* End Footer */}
          </div>
          {/* End Tab Content */}
        </div>
      </div>
    </>
  );
}

export default NotificationDropdown;

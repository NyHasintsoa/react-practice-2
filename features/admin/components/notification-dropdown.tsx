import { notificationList as notifications } from "@/features/admin/constants";
import { cn } from "@/libs/utils";
import { BellRing } from "lucide-react";

function NotificationDropdown({ className }: { className?: string }) {
  return (
    <>
      <div className={cn("dropdown", className)}>
        <label tabIndex={0} className="btn btn-ghost btn-circle">
          <div className="indicator">
            <span className="w-5 h-5 flex justify-center items-center">
              <BellRing size={18} />
            </span>
            {notifications.filter((n) => !n.read).length > 0 && (
              <span className="badge badge-xs badge-primary indicator-item">
                {notifications.filter((n) => !n.read).length}
              </span>
            )}
          </div>
        </label>
        <div
          tabIndex={0}
          className="mt-3 z-[1] card card-compact w-80 bg-base-100 shadow rounded-box dropdown-content"
        >
          <div className="card-body">
            <span className="font-bold text-lg">Notifications</span>
            <div className="h-64 overflow-y-auto">
              <div className="menu menu-compact">
                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={cn(
                        "py-2 px-4 border-b border-base-300",
                        !notification.read && "bg-primary/20",
                      )}
                    >
                      <p className="text-sm">{notification.message}</p>
                      <p className="text-xs text-base-content/60">
                        {notification.time}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-base-content/60 py-4 text-center">
                    No notifications
                  </p>
                )}
              </div>
            </div>
            <div className="card-actions">
              <button className="btn btn-primary btn-block btn-sm">
                Mark all as read
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NotificationDropdown;

import { cn } from "@/libs/utils";
import { CheckSquare } from "lucide-react";
import type { NotificationItem } from "@/features/admin/types";

function NotificationDropdownItem({
  notification,
}: {
  notification: NotificationItem;
}) {
  return (
    <li
      className={cn(
        "relative group w-full flex gap-x-5 text-start dark:bg-neutral-800 p-5",
        !notification.read && "bg-gray-100",
      )}
    >
      <div className="relative shrink-0">
        <span className="w-8 md:w-10 h-8 md:h-10 bg-primary text-primary-content font-bold flex size-full items-center justify-center rounded-full cursor-pointer select-none">
          AV
        </span>
        {!notification.read && (
          <span className="absolute top-4 -start-3 size-2 bg-blue-600 rounded-sm dark:bg-blue-500" />
        )}
      </div>

      <div className="grow">
        <p className="text-xs text-gray-500 dark:text-neutral-500">
          2 hours ago
        </p>
        <span className="block text-sm font-bold text-gray-800 dark:text-neutral-300">
          Eilis Warner
        </span>
        <p className="text-sm text-gray-500 dark:text-neutral-500">
          changed an issue from 'in Progress' to 'Review'
        </p>
      </div>

      <div className="sm:group-hover:opacity-100 sm:opacity-0 sm:absolute top-5 end-5">
        {/* Segment Button Group */}
        <div className="inline-block p-0.5 bg-white border border-gray-200 rounded-lg shadow transition-all ease-out dark:bg-neutral-800 dark:border-neutral-700">
          <div className="flex items-center">
            <div className="relative inline-block">
              <button
                type="button"
                className="size-7 flex shrink-0 justify-center items-center text-gray-500 hover:bg-gray-100 hover:text-gray-800 rounded-sm disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-gray-100 dark:hover:bg-neutral-700 dark:text-neutral-400 dark:focus:bg-neutral-700"
              >
                <CheckSquare className="shrink-0 size-4" />
              </button>
            </div>
          </div>
        </div>
        {/* End Segment Button Group */}
      </div>
    </li>
  );
}

export default NotificationDropdownItem;

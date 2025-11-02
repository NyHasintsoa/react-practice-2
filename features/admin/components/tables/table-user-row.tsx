import { EllipsisVertical, File, Trash2 } from "lucide-react";
import { Link } from "react-router";

function TableUserRow() {
  return (
    <tr className="bg-white hover:bg-gray-50 dark:bg-neutral-900 dark:hover:bg-neutral-800">
      <td className="block p-2">
        <div className="flex items-center gap-x-3">
          <span className="inline-flex items-center justify-center size-9.5 rounded-full bg-gray-300 dark:bg-neutral-700">
            <span className="font-medium text-gray-800 dark:text-neutral-200">
              AB
            </span>
          </span>
          <div className="grow">
            <span className="block text-sm font-semibold text-gray-800 dark:text-neutral-200">
              Christina Bersh
            </span>
            <span className="block text-sm text-gray-500 dark:text-neutral-500">
              christina@site.com
            </span>
          </div>
        </div>
      </td>

      <td className="size-px whitespace-nowrap">
        <span className="block px-6 py-2">
          <span className="text-sm text-gray-600 dark:text-neutral-400">
            role
          </span>
        </span>
      </td>

      <td className="size-px whitespace-nowrap">
        <span className="block px-6 py-2">
          <span className="text-sm text-gray-600 dark:text-neutral-400">
            {new Date().toLocaleDateString()}
          </span>
        </span>
      </td>

      <td className="size-px whitespace-nowrap">
        <div className="dropdown dropdown-end">
          <span tabIndex={0} className="py-1.5">
            <span className="p-1 inline-flex justify-center items-center gap-2 rounded-lg border border-gray-200 font-medium bg-white text-gray-700 shadow-2xs align-middle hover:bg-gray-50 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-blue-600 transition-all text-sm dark:bg-neutral-900 dark:hover:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-400 dark:hover:text-white dark:focus:ring-offset-gray-800">
              <EllipsisVertical className="shrink-0 size-4" />
            </span>
          </span>
          <ul
            tabIndex={-1}
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-32 p-2 shadow-sm"
          >
            <li>
              <Link to={""}>
                <File className="shrink-0 size-4" /> View
              </Link>
            </li>
            <li>
              <a className="text-red-500 hover:bg-red-600/80 hover:text-white transition-colors duration-300">
                <Trash2 className="shrink-0 size-4" /> Delete
              </a>
            </li>
          </ul>
        </div>
      </td>
    </tr>
  );
}

export default TableUserRow;

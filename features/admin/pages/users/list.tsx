import { PlusCircle, Search } from "lucide-react";
import TableUserRow from "../../components/tables/table-user-row";

function ListUsers() {
  return (
    <div className="max-w-[85rem] px-4 sm:px-6 lg:px-8 mx-auto">
      {/* Card */}
      <div className="flex flex-col">
        <div className="-m-1.5 overflow-x-auto">
          <div className="p-1.5 min-w-full inline-block align-middle">
            <div className="bg-white border border-gray-200 rounded-xl shadow-2xs overflow-hidden dark:bg-neutral-900 dark:border-neutral-700">
              {/* Header */}
              <div className="px-6 py-4 grid gap-3 md:flex md:justify-between md:items-center border-b border-gray-200 dark:border-neutral-700">
                {/* Input */}
                <div className="sm:col-span-1">
                  <label htmlFor="search-table-query" className="sr-only">
                    Recherche
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="search-table-query"
                      className="py-2 px-3 ps-11 block w-full border border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
                      placeholder="Search"
                    />
                    <div className="absolute inset-y-0 start-0 flex items-center pointer-events-none ps-4">
                      <Search className="size-4 text-gray-400 dark:text-neutral-500" />
                    </div>
                  </div>
                </div>
                {/* End Input */}
                <div>
                  <div className="inline-flex gap-x-2">
                    <a
                      className="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-hidden focus:bg-blue-700"
                      href="#"
                    >
                      <PlusCircle />
                      Nouvelle Utilisateur
                    </a>
                  </div>
                </div>
              </div>
              {/* End Header */}
              {/* Table */}
              <table className="min-w-full divide-y divide-gray-200 dark:divide-neutral-700">
                <thead className="bg-gray-50 dark:bg-neutral-900">
                  <tr>
                    <th
                      scope="col"
                      className="cursor-pointer px-6 py-3 text-start"
                    >
                      <div className="flex items-center gap-x-2 text-xs font-semibold uppercase text-gray-800 dark:text-neutral-200">
                        Nom
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="cursor-pointer px-6 py-3 text-start"
                    >
                      <div className="flex items-center gap-x-2 text-xs font-semibold uppercase text-gray-800 dark:text-neutral-200">
                        Role
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="cursor-pointer px-6 py-3 text-start"
                    >
                      <div className="flex items-center gap-x-2 text-xs font-semibold uppercase text-gray-800 dark:text-neutral-200">
                        Inscris-le
                      </div>
                    </th>
                    <th scope="col" className="px-6 py-3 text-end" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-neutral-700">
                  <TableUserRow />
                  <TableUserRow />
                  <TableUserRow />
                  <TableUserRow />
                  <TableUserRow />
                </tbody>
              </table>
              <div className="px-6 py-4 grid gap-3 md:flex md:justify-center md:items-center border-t border-gray-200 dark:border-neutral-700">
                <nav
                  className="flex justify-between items-center gap-x-1"
                  aria-label="Pagination"
                >
                  <button
                    type="button"
                    className="min-h-9.5 min-w-9.5 py-2 px-2.5 inline-flex justify-center items-center gap-x-2 text-sm rounded-lg text-gray-800 hover:bg-gray-100 focus:outline-hidden focus:bg-gray-100 dark:text-white dark:hover:bg-white/10 dark:focus:bg-white/10"
                    aria-label="Previous"
                  >
                    <svg
                      className="shrink-0 size-3.5"
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                    <span aria-hidden="true" className="hidden sm:block">
                      Previous
                    </span>
                  </button>
                  <div className="flex items-center gap-x-1">
                    <span className="min-h-9.5 min-w-9.5 flex justify-center items-center border border-gray-200 text-gray-800 py-2 px-3 text-sm rounded-lg focus:outline-hidden focus:bg-gray-50 dark:border-neutral-700 dark:text-white dark:focus:bg-white/10">
                      1
                    </span>
                    <span className="min-h-9.5 flex justify-center items-center text-gray-500 py-2 px-1.5 text-sm dark:text-neutral-500">
                      of
                    </span>
                    <span className="min-h-9.5 flex justify-center items-center text-gray-500 py-2 px-1.5 text-sm dark:text-neutral-500">
                      3
                    </span>
                  </div>
                  <button
                    type="button"
                    className="min-h-9.5 min-w-9.5 py-2 px-2.5 inline-flex justify-center items-center gap-x-2 text-sm rounded-lg text-gray-800 hover:bg-gray-100 focus:outline-hidden focus:bg-gray-100 dark:text-white dark:hover:bg-white/10 dark:focus:bg-white/10"
                  >
                    <span aria-hidden="true" className="hidden sm:block">
                      Next
                    </span>
                    <svg
                      className="shrink-0 size-3.5"
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Card */}
    </div>
  );
}

export default ListUsers;

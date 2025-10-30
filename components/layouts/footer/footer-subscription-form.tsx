function FooterSubscriptionForm() {
  return (
    <div className="col-span-2">
      <h4 className="font-semibold text-gray-100">Stay up to date</h4>
      <form>
        <div className="p-1.5 flex flex-col sm:flex-row items-center gap-2 border border-gray-200 rounded-lg dark:border-neutral-700">
          <div className="relative w-full">
            <label htmlFor="hero-input" className="sr-only">
              Subscribe
            </label>
            <div className="absolute inset-y-0 start-0 flex items-center pointer-events-none z-20 ps-3">
              <svg
                className="shrink-0 size-4 text-gray-400 dark:text-neutral-600"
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
                <rect width={20} height={16} x={2} y={4} rx={2} />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <input
              type="text"
              id="hero-input"
              name="hero-input"
              className="py-1.5 sm:py-2 ps-9 pe-3 block w-full rounded-lg sm:text-sm input"
              placeholder="Enter your email"
            />
          </div>
          <button
            type="button"
            className="w-full sm:w-auto text-sm font-semibold rounded-md border border-transparent btn btn-primary"
          >
            Subscribe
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
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
        <p className="mt-2 text-xs text-gray-500 dark:text-neutral-500">
          No spam, unsubscribe at any time.
        </p>
      </form>
    </div>
  );
}

export default FooterSubscriptionForm;

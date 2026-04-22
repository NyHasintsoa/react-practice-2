import { useCookies } from "@/hooks/useCookies";
import { cn } from "@/libs/utils";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

function CookieBanner() {
  const { isVisible, setIsVisible } = useCookies();

  const closeCookieCard = () => {
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          <motion.div
            className={cn(
              "fixed bottom-0 end-0 z-60 sm:max-w-sm w-full mx-auto p-6"
            )}
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            {/* Card */}
            <motion.div
              className="p-4 bg-white/60 backdrop-blur-lg rounded-xl shadow-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.15 }}
            >
              <div className="flex justify-between gap-x-5">
                <div className="grow">
                  <h2 className="font-semibold text-gray-800">
                    Cookie Settings
                  </h2>
                </div>
                <motion.button
                  type="button"
                  onClick={closeCookieCard}
                  className="cursor-pointer inline-flex rounded-full p-2 text-gray-500 hover:bg-white focus:outline-hidden"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <span className="sr-only">Dismiss</span>
                  <X className="shrink-0 size-4" />
                </motion.button>
              </div>
              <motion.p
                className="mt-2 text-sm text-gray-800"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.15 }}
              >
                We use cookies to improve your experience and for marketing.
                Visit our&nbsp;
                <a
                  className="inline-flex items-center gap-x-1.5 text-blue-600 decoration-2 hover:underline focus:outline-hidden focus:underline font-medium"
                  href="#"
                >
                  Cookies Policy
                </a>
                &nbsp; to learn more.
              </motion.p>
              <motion.div
                className="mt-5 mb-2 w-full flex gap-x-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.15 }}
              >
                <div className="grid w-full">
                  <motion.button
                    type="button"
                    className="btn text-sm font-medium rounded-lg border-transparent bg-blue-600 text-white hover:bg-blue-700"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Allow all
                  </motion.button>
                </div>
                <div className="grid w-full">
                  <motion.button
                    type="button"
                    className="btn text-sm font-medium rounded-lg border-transparent bg-blue-600 text-white hover:bg-blue-700"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Reject all
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
            {/* End Card */}
          </motion.div>

          <motion.svg
            className="-z-1 absolute bottom-0 end-0"
            width={273}
            height={250}
            viewBox="0 0 273 250"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.2 }}
          >
            <defs>
              <clipPath id="clip0_1727_230">
                <rect width={273} height={250} fill="white" />
              </clipPath>
            </defs>
          </motion.svg>
        </>
      )}
    </AnimatePresence>
  );
}

export default CookieBanner;

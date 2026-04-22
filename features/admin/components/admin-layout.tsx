import { type ReactNode } from "react";
import { dashboardBreadcrumbs, userInfo } from "@/features/admin/constants";
import { navItems } from "@/features/admin/constants";
import { cn } from "@/libs/utils";
import { PanelLeft, MenuIcon, XIcon } from "lucide-react";
import UserProfileDropdown from "./user-profile-dropdown";
import NotificationDropdown from "./notification-dropdown";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import useSidebar from "../hooks/useSidebar";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "framer-motion";

const AdminLayout = ({ children }: { children: ReactNode }) => {
  const {
    sidebarOpen,
    isMobile,
    mobileMenuOpen,
    toggleSidebar,
    toggleMobileMenu,
  } = useSidebar();

  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen bg-base-100 flex-col md:flex-row">
      {/* Mobile menu button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <motion.button
          onClick={toggleMobileMenu}
          className="btn btn-circle btn-sm bg-base-100 shadow-md"
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={mobileMenuOpen ? "close" : "menu"}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {mobileMenuOpen ? <XIcon size={15} /> : <MenuIcon size={18} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile profile button */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <UserProfileDropdown user={userInfo} />
      </div>

      {/* Sidebar - Unified for both mobile and desktop */}
      <motion.div
        className={cn(
          "bg-base-100 shadow-lg z-40",
          isMobile
            ? cn(
                "fixed top-0 left-0 right-0 h-16",
                mobileMenuOpen ? "h-screen overflow-y-auto" : "overflow-hidden"
              )
            : cn("fixed h-full", sidebarOpen ? "w-64" : "w-20")
        )}
        animate={{
          width: isMobile ? "100%" : sidebarOpen ? 256 : 80,
          height: isMobile ? (mobileMenuOpen ? "100vh" : 64) : "100%",
        }}
        transition={{ duration: 0.2 }}
      >
        <Link
          to={"/"}
          className="p-4 border-b border-base-300 flex items-center justify-center gap-2 h-16"
        >
          <motion.div
            className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="text-white font-bold text-sm">DS</span>
          </motion.div>
          <motion.span
            className="font-bold text-xl text-primary"
            initial={false}
            animate={{
              opacity: sidebarOpen || isMobile ? 1 : 0,
              width: sidebarOpen || isMobile ? "auto" : 0,
              display: sidebarOpen || isMobile ? "block" : "none",
            }}
            transition={{ duration: 0.15 }}
          >
            DigitalSuite
          </motion.span>
        </Link>

        <AnimatePresence>
          {(mobileMenuOpen || !isMobile) && (
            <motion.div
              className={cn(
                "p-4",
                isMobile
                  ? "overflow-y-auto h-[calc(100vh-4rem)]"
                  : "h-[calc(100vh-4rem)] flex flex-col"
              )}
              initial={isMobile ? { opacity: 0, scale: 0.95 } : false}
              animate={isMobile ? { opacity: 1, scale: 1 } : false}
              exit={isMobile ? { opacity: 0, scale: 0.95 } : undefined}
              transition={{ duration: 0.15 }}
            >
              {/* Main navigation items */}
              <nav className={cn("space-y-2", !isMobile && "flex-grow")}>
                {navItems.map((item, index) => (
                  <motion.div
                    key={index}
                    className={cn(
                      "space-y-2 flex flex-col border-t border-gray-200 first:border-t-0 first:pt-0 first:mt-0 dark:border-neutral-700",
                      !sidebarOpen && "pt-2"
                    )}
                    initial={isMobile ? { opacity: 0, y: 10 } : false}
                    animate={isMobile ? { opacity: 1, y: 0 } : false}
                    transition={{ duration: 0.15, delay: index * 0.05 }}
                  >
                    <AnimatePresence>
                      {sidebarOpen && (
                        <motion.span
                          className="block ps-2.5 my-2 font-medium text-xs uppercase text-gray-500 dark:text-neutral-500"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.1 }}
                        >
                          {item.name}
                        </motion.span>
                      )}
                    </AnimatePresence>

                    {/* All Links in the item */}
                    {item.links.map((link, linkIndex) => (
                      <motion.div
                        key={linkIndex}
                        initial={isMobile ? { opacity: 0, x: -10 } : false}
                        animate={isMobile ? { opacity: 1, x: 0 } : false}
                        transition={{ duration: 0.15, delay: linkIndex * 0.03 }}
                      >
                        <Link
                          onClick={toggleMobileMenu}
                          to={link.href}
                          className={cn(
                            "flex items-center py-2 text-base-content hover:bg-primary/10 rounded-lg",
                            pathname === link.href
                              ? "px-2 bg-primary/10 hover:bg-primary/30 border-l-4 border-primary"
                              : "px-3"
                          )}
                        >
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <link.icon className="shrink-0 size-5" />
                          </motion.div>

                          {/* Hide label when sidebar is collapsed on desktop */}
                          <motion.span
                            className="mx-4 font-medium"
                            initial={false}
                            animate={{
                              opacity: sidebarOpen || isMobile ? 1 : 0,
                              width: sidebarOpen || isMobile ? "auto" : 0,
                            }}
                            transition={{ duration: 0.15 }}
                          >
                            {link.label}
                          </motion.span>
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Main Content */}
      <motion.div
        className="flex-1"
        animate={{
          marginLeft: isMobile ? 0 : sidebarOpen ? 256 : 80,
        }}
        transition={{ duration: 0.2 }}
      >
        {/* Sticky Header */}
        <header className="sticky top-0 bg-base-100 shadow-sm z-30">
          <div className="flex sm:flex-row md:items-center justify-between md:px-6 px-4 py-3">
            <div className="flex items-center">
              {/* Sidebar toggler - moved to header */}
              {!isMobile && (
                <motion.button
                  onClick={toggleSidebar}
                  className="mr-4 p-2 rounded-lg hover:bg-base-300 cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <motion.span
                    className="w-4 h-4"
                    animate={{ rotate: sidebarOpen ? 0 : 180 }}
                    transition={{ duration: 0.2 }}
                  >
                    <PanelLeft size={20} />
                  </motion.span>
                </motion.button>
              )}

              <Breadcrumbs
                className="text-sm"
                breadcrumbs={dashboardBreadcrumbs}
              />
            </div>
            <div className="flex items-center space-x-2 md:space-x-4 mt-4 md:mt-0">
              <NotificationDropdown className={"dropdown-end w-full"} />
              <UserProfileDropdown
                user={userInfo}
                className="hidden md:block"
              />
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 md:p-6">{children}</main>
      </motion.div>
    </div>
  );
};

export default AdminLayout;

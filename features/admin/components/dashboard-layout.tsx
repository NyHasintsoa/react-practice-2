import React, { type ReactNode } from "react";
import { dashboardBreadcrumbs, userInfo } from "@/features/admin/constants";
import { navItems } from "@/features/admin/constants";
import { cn } from "@/libs/utils";
import { PanelLeft, MenuIcon, XIcon } from "lucide-react";
import UserProfileDropdown from "./user-profile-dropdown";
import NotificationDropdown from "./notification-dropdown";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import useSidebar from "../hooks/useSidebar";
import { Link, useLocation } from "react-router";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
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
        <button
          onClick={toggleMobileMenu}
          className="btn btn-circle btn-sm bg-base-100 shadow-md"
        >
          {mobileMenuOpen ? <XIcon size={15} /> : <MenuIcon size={18} />}
        </button>
      </div>

      {/* Mobile profile button */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <UserProfileDropdown user={userInfo} />
      </div>

      {/* Sidebar - Unified for both mobile and desktop */}
      <div
        className={cn(
          "bg-base-100 shadow-lg z-40 transition-all duration-300",
          isMobile
            ? cn(
                "fixed top-0 left-0 right-0 h-16",
                mobileMenuOpen ? "h-screen overflow-y-auto" : "overflow-hidden",
              )
            : cn(
                "fixed h-full transition-width duration-300",
                sidebarOpen ? "w-64" : "w-20",
              ),
        )}
      >
        <Link
          to={"/"}
          className="p-4 border-b border-base-300 flex items-center justify-center gap-2 h-16"
        >
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">DS</span>
          </div>
          <span
            className={cn(
              "font-bold text-xl text-primary transition-all duration-100",
              sidebarOpen || isMobile ? "opacity-100" : "opacity-0 w-0 hidden",
            )}
          >
            DigitalSuite
          </span>
        </Link>

        {(mobileMenuOpen || !isMobile) && (
          <div
            className={cn(
              "p-4",
              isMobile
                ? "overflow-y-auto h-[calc(100vh-4rem)]"
                : "h-[calc(100vh-4rem)] flex flex-col",
            )}
          >
            {/* Main navigation items */}
            <nav className={cn("space-y-2", !isMobile && "flex-grow")}>
              {navItems.map((item, index) => (
                <div
                  key={index}
                  className={cn(
                    "space-y-2 flex flex-col border-t border-gray-200 first:border-t-0 first:pt-0 first:mt-0 dark:border-neutral-700",
                    !sidebarOpen && "pt-2",
                  )}
                >
                  {sidebarOpen && (
                    <span className="block ps-2.5 my-2 font-medium text-xs uppercase text-gray-500 dark:text-neutral-500">
                      {item.name}
                    </span>
                  )}

                  {/* All Links in the item */}
                  {item.links.map((link, index) => (
                    <Link
                      onClick={toggleMobileMenu}
                      key={index}
                      to={link.href}
                      className={cn(
                        "flex items-center py-2 text-base-content hover:bg-primary/10 rounded-lg transition-colors duration-200",
                        pathname === link.href
                          ? "px-2 bg-primary/10 hover:bg-primary/30 border-l-4 border-primary"
                          : "px-3",
                      )}
                    >
                      <link.icon className="shrink-0 size-5" />

                      {/* Hide label when sidebar is collapsed on desktop */}
                      <span
                        className={cn(
                          "mx-4 font-medium transition-all duration-300",
                          sidebarOpen || isMobile ? "" : "w-0 hidden",
                        )}
                      >
                        {link.label}
                      </span>
                    </Link>
                  ))}
                </div>
              ))}
            </nav>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div
        className={cn(
          "flex-1 transition-margin duration-300",
          isMobile ? "mt-16" : sidebarOpen ? "md:ml-64" : "md:ml-20",
        )}
      >
        {/* Sticky Header */}
        <header className="sticky top-0 bg-base-100 shadow-sm z-30">
          <div className="flex sm:flex-row md:items-center justify-between md:px-6 px-4 py-3">
            <div className="flex items-center">
              {/* Sidebar toggler - moved to header */}
              {!isMobile && (
                <button
                  onClick={toggleSidebar}
                  className="mr-4 p-2 rounded-lg hover:bg-base-300 transition-colors duration-200"
                >
                  <span className="w-4 h-4">
                    <PanelLeft size={20} />
                  </span>
                </button>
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
      </div>
    </div>
  );
};

export default DashboardLayout;

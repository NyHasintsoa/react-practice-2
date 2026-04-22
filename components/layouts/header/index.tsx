import { Logo } from "@/components/ui";
import { cn } from "@/libs/utils";
import { Link, useLocation } from "react-router";
import UserDropdown from "./user-dropdown";

function Header() {
  const { pathname } = useLocation();

  const navItems = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Contact", href: "/contact" },
    { title: "Blog", href: "/blog" },
  ];

  return (
    <header className="fixed top-0 w-full bg-base-100 shadow-md z-50">
      <nav className="container mx-auto px-6">
        <div className="navbar">
          <div className="navbar-start">
            <Link to="/">
              <Logo />
            </Link>
          </div>

          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal space-x-4">
              {navItems.map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.href}
                    className={cn(
                      pathname === item.href
                        ? "bg-primary text-white"
                        : "text-base-content hover:text-primary transition-colors"
                    )}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <details>
                  <summary>Parent</summary>
                  <ul className="p-2 w-48">
                    <li>
                      <a>Submenu 1</a>
                    </li>
                    <li>
                      <a>Submenu 2</a>
                    </li>
                  </ul>
                </details>
              </li>
            </ul>
          </div>

          <div className="navbar-end">
            <UserDropdown />

            <div className="dropdown dropdown-end lg:hidden md:ms-3 sm:ms-2">
              <label tabIndex={0} className="btn btn-ghost btn-circle">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h7"
                  />
                </svg>
              </label>
              <ul
                tabIndex={0}
                className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52"
              >
                {navItems.map((item, index) => (
                  <li key={index}>
                    <Link to={item.href}>{item.title}</Link>
                  </li>
                ))}
                <li>
                  <a>Parent</a>
                  <ul className="p-2">
                    <li>
                      <a>Submenu 1</a>
                    </li>
                    <li>
                      <a>Submenu 2</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a>Item 3</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;

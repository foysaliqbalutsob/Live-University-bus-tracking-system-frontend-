import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { CiLight } from "react-icons/ci";
import { MdLightMode } from "react-icons/md";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const shouldUseDark = savedTheme ? savedTheme === "dark" : prefersDark;

    setDarkMode(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const navLinks = [
    { to: "/", label: "Live Map" },
    { to: "/tracking", label: "Tracking Bus" },
    { to: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/60 shadow-sm backdrop-blur-xl transition-all duration-300 dark:bg-surface/70">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-8 lg:px-12">
        <div className="flex items-center gap-4">
          <span className="text-xl font-extrabold tracking-tight text-primary">
            UniTransit Live
          </span>
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  isActive
                    ? "border-b-2 border-primary pb-1 font-semibold text-primary"
                    : "font-semibold text-secondary transition-colors hover:text-primary"
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDarkMode((value) => !value)}
            className="flex items-center justify-center rounded-full border border-outline-variant bg-surface-container p-2 text-primary transition-all hover:scale-105"
            aria-label="Toggle theme"
          >
            <span className="material-symbols-outlined text-[20px]">
              {darkMode ? <CiLight /> : <MdLightMode />}
            </span>
          </button>

          <NavLink
            to="/signup"
            className="hidden items-center border gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition-all hover:scale-105 md:flex"
          >
            Sign Up
          </NavLink>

          <NavLink
            to="/login"
            className="hidden items-center border gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition-all hover:scale-105 md:flex"
          >
            Log In
          </NavLink>

          <div className="dropdown dropdown-end md:hidden">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <span className="material-symbols-outlined text-primary">
                menu
              </span>
            </div>
            <ul
              tabIndex={0}
              className="menu dropdown-content z-[1] mt-3 w-52 rounded-box border border-outline-variant bg-base-100 p-3 shadow"
            >
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to}>{link.label}</NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

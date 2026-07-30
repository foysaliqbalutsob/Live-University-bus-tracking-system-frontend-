import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { CiLight } from "react-icons/ci";
import { MdLightMode } from "react-icons/md";
import useAuth from "../../../Hooks/useAuth"; // 🌟 আপনার useAuth হুকের সঠিক পাথটি দিন

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);

  // 🌟 AuthProvider থেকে user এবং logOut নিয়ে আসা হলো
  const { user, logOut } = useAuth();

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
    { to: "/where-i-am", label: "Where I Am" },
    { to: "/tracking", label: "Route" },
    { to: "/about", label: "About" },
    { to: "/complain", label: "complain" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/60 shadow-sm backdrop-blur-xl transition-all duration-300 dark:bg-slate-950/80 dark:border-slate-900">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-8 lg:px-12">
        {/* Left Side: Brand & Links */}
        <div className="flex items-center gap-4">
          <span className="text-xl font-extrabold tracking-tight text-blue-600 dark:text-blue-400">
            UniTransit Live
          </span>
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  isActive
                    ? "border-b-2 border-blue-600 pb-1 font-semibold text-blue-600 dark:text-blue-400"
                    : "font-semibold text-slate-600 dark:text-slate-300 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Right Side: Actions (Theme, Profile/Auth) */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setDarkMode((value) => !value)}
            className="flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-2 text-blue-600 dark:text-blue-400 transition-all hover:scale-105"
            aria-label="Toggle theme"
          >
            {darkMode ? (
              <CiLight className="text-lg" />
            ) : (
              <MdLightMode className="text-lg" />
            )}
          </button>

          {/* 🌟 Conditional Rendering based on User Login Status */}
          {user ? (
            // ১. ইউজার লগইন থাকলে: প্রোফাইল এবং টেক্সট আকারে Sign Out দেখাবে (কোনো বাটন ব্যাকগ্রাউন্ড নেই)
            <div className="hidden md:flex items-center gap-3">
              {/* Profile Section */}
              <div className="flex items-center gap-2 border-r border-slate-200 dark:border-slate-800 pr-3">
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="profile"
                    className="h-8 w-8 rounded-full object-cover ring-2 ring-blue-500/20"
                  />
                ) : (
                  <div className="h-8 w-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 text-xs font-bold">
                    {user?.displayName
                      ? user.displayName.charAt(0).toUpperCase()
                      : "U"}
                  </div>
                )}
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  {user?.displayName || "User"}
                </span>
              </div>

              {/* Sign Out Clickable Text */}
              <button
                onClick={logOut}
                className="text-sm font-bold text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 transition-colors cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            // ২. ইউজার লগইন না থাকলে: Sign In ও Sign Up লিংক দেখাবে
            <div className="hidden md:flex items-center gap-4">
              <NavLink
                to="/login"
                className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Sign In
              </NavLink>
              <NavLink
                to="/signup"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/10 transition-all hover:bg-blue-700 hover:scale-105"
              >
                Sign Up
              </NavLink>
            </div>
          )}

          {/* Mobile Responsive Dropdown Menu */}
          <div className="dropdown dropdown-end md:hidden">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle text-slate-700 dark:text-slate-200"
            >
              <span className="text-xl">☰</span>
            </div>
            <ul
              tabIndex={0}
              className="menu dropdown-content z-[1] mt-3 w-52 rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className="dark:text-slate-200 font-medium"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}

              {/* Mobile Profile & Sign Out/In */}
              <div className="border-t border-slate-100 dark:border-slate-800 mt-2 pt-2">
                {user ? (
                  <div className="space-y-2 px-3 py-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>👤</span>
                      <span className="truncate">
                        {user?.displayName || user?.email}
                      </span>
                    </div>
                    <button
                      onClick={logOut}
                      className="w-full text-left text-sm font-bold text-rose-500 block"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <>
                    <li>
                      <NavLink
                        to="/login"
                        className="dark:text-slate-200 font-medium"
                      >
                        Sign In
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/signup"
                        className="dark:text-slate-200 font-medium"
                      >
                        Sign Up
                      </NavLink>
                    </li>
                  </>
                )}
              </div>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

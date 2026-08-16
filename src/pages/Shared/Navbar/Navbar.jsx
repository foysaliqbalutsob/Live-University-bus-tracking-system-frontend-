import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router";
import {
  FiMap,
  FiMapPin,
  FiInfo,
  FiMessageSquare,
  FiLogIn,
  FiUserPlus,
  FiLogOut,
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
  FiNavigation,
  FiChevronDown,
} from "react-icons/fi";

import useAuth from "../../../Hooks/useAuth";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { user, logOut } = useAuth();

  // =====================================================
  // LOAD SAVED THEME
  // =====================================================

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    const shouldUseDark = savedTheme
      ? savedTheme === "dark"
      : prefersDark;

    setDarkMode(shouldUseDark);

    document.documentElement.classList.toggle(
      "dark",
      shouldUseDark,
    );
  }, []);

  // =====================================================
  // CHANGE THEME
  // =====================================================

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      darkMode,
    );

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light",
    );
  }, [darkMode]);

  // =====================================================
  // CLOSE MOBILE MENU
  // =====================================================

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = async () => {
    try {
      await logOut();
      closeMobileMenu();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // =====================================================
  // NAVIGATION
  // =====================================================

  const navLinks = [
    {
      to: "/",
      label: "Live Map",
      icon: FiMap,
      end: true,
    },
    {
      to: "/where-i-am",
      label: "Where I Am",
      icon: FiNavigation,
    },
    {
      to: "/tracking",
      label: "Route",
      icon: FiMapPin,
    },
    {
      to: "/about",
      label: "About",
      icon: FiInfo,
    },
    {
      to: "/complain",
      label: "Complain",
      icon: FiMessageSquare,
    },
  ];

  // =====================================================
  // NAV LINK STYLE
  // =====================================================

  const getNavLinkClass = ({ isActive }) => `
    group relative flex items-center gap-2
    rounded-xl px-3 py-2
    text-sm font-semibold
    transition-all duration-200
    ${
      isActive
        ? "bg-blue-500/10 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
        : "text-slate-600 hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-blue-400"
    }
  `;

  return (
    <header
      className="
        sticky top-0 z-50 w-full
        border-b border-slate-200/70
        bg-white/80
        shadow-sm
        backdrop-blur-2xl
        transition-all duration-300
        dark:border-slate-800
        dark:bg-slate-950/85
      "
    >
      <nav
        className="
          mx-auto flex h-[72px] w-full max-w-7xl
          items-center justify-between
          px-4 sm:px-6 lg:px-8
        "
      >

        {/* =================================================
            BRAND
        ================================================= */}

        <Link
          to="/"
          onClick={closeMobileMenu}
          className="group flex items-center gap-3"
        >
          {/* LOGO */}

          <div
            className="
              flex h-10 w-10 items-center justify-center
              rounded-xl
              bg-gradient-to-br
              from-blue-600 to-cyan-500
              text-white
              shadow-lg shadow-blue-500/20
              transition-transform duration-200
              group-hover:scale-105
            "
          >
            <FiMapPin className="text-xl" />
          </div>

          {/* BRAND TEXT */}

          <div className="hidden sm:block">
            <h1
              className="
                text-base font-black
                tracking-tight
                text-slate-900
                dark:text-white
              "
            >
              UniTransit
              <span className="text-blue-600 dark:text-blue-400">
                {" "}Live
              </span>
            </h1>

            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Smart Bus Tracking
            </p>
          </div>
        </Link>

        {/* =================================================
            DESKTOP NAVIGATION
        ================================================= */}

        <div className="hidden items-center gap-1 lg:flex">

          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={getNavLinkClass}
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`text-[17px] ${
                        isActive
                          ? "text-blue-600 dark:text-blue-400"
                          : ""
                      }`}
                    />

                    <span>{link.label}</span>

                    {isActive && (
                      <span
                        className="
                          absolute bottom-0 left-1/2
                          h-0.5 w-5
                          -translate-x-1/2
                          rounded-full
                          bg-blue-600
                          dark:bg-blue-400
                        "
                      />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}

          {/* HOST BUS */}

          <NavLink
            to="/host-bus"
            className={({ isActive }) => `
              ml-2 flex items-center gap-2
              rounded-xl
              px-4 py-2.5
              text-sm font-bold
              transition-all duration-200
              ${
                isActive
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/20"
                  : "bg-emerald-500 text-white shadow-md shadow-emerald-500/10 hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-lg"
              }
            `}
          >
            <FiMapPin className="text-base" />
            Host a Bus
          </NavLink>
        </div>

        {/* =================================================
            RIGHT SIDE
        ================================================= */}

        <div className="flex items-center gap-2 sm:gap-3">

          {/* THEME */}

          <button
            type="button"
            onClick={() => setDarkMode((value) => !value)}
            className="
              flex h-10 w-10 items-center justify-center
              rounded-xl
              border border-slate-200
              bg-slate-100
              text-slate-600
              transition-all
              hover:scale-105
              hover:bg-slate-200
              dark:border-slate-800
              dark:bg-slate-900
              dark:text-slate-300
              dark:hover:bg-slate-800
            "
            aria-label="Toggle theme"
            title={
              darkMode
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
          >
            {darkMode ? (
              <FiSun className="text-lg" />
            ) : (
              <FiMoon className="text-lg" />
            )}
          </button>

          {/* =================================================
              DESKTOP AUTH
          ================================================= */}

          <div className="hidden items-center gap-3 md:flex">

            {user ? (
              <>
                {/* PROFILE */}

                <div
                  className="
                    flex items-center gap-2
                    rounded-xl
                    border border-slate-200
                    bg-slate-50
                    px-2.5 py-1.5
                    dark:border-slate-800
                    dark:bg-slate-900
                  "
                >
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt="Profile"
                      className="
                        h-8 w-8
                        rounded-lg
                        object-cover
                        ring-2 ring-blue-500/20
                      "
                    />
                  ) : (
                    <div
                      className="
                        flex h-8 w-8
                        items-center justify-center
                        rounded-lg
                        bg-blue-500/10
                        text-sm font-black
                        text-blue-600
                        dark:text-blue-400
                      "
                    >
                      {user?.displayName
                        ?.charAt(0)
                        ?.toUpperCase() || "U"}
                    </div>
                  )}

                  <div className="max-w-[110px]">
                    <p className="truncate text-xs font-bold text-slate-800 dark:text-slate-200">
                      {user?.displayName || "User"}
                    </p>

                    <p className="truncate text-[9px] text-slate-400">
                      Account
                    </p>
                  </div>
                </div>

                {/* LOGOUT */}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="
                    flex items-center gap-1.5
                    rounded-xl
                    px-3 py-2
                    text-xs font-bold
                    text-rose-500
                    transition-all
                    hover:bg-rose-500/10
                    dark:text-rose-400
                  "
                >
                  <FiLogOut />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                {/* SIGN IN */}

                <NavLink
                  to="/login"
                  className="
                    flex items-center gap-2
                    rounded-xl
                    px-3 py-2
                    text-sm font-semibold
                    text-slate-600
                    transition-colors
                    hover:text-blue-600
                    dark:text-slate-300
                    dark:hover:text-blue-400
                  "
                >
                  <FiLogIn />
                  Sign In
                </NavLink>

                {/* SIGN UP */}

                <NavLink
                  to="/signup"
                  className="
                    flex items-center gap-2
                    rounded-xl
                    bg-blue-600
                    px-4 py-2.5
                    text-sm font-bold
                    text-white
                    shadow-lg
                    shadow-blue-500/20
                    transition-all
                    hover:-translate-y-0.5
                    hover:bg-blue-700
                    hover:shadow-blue-500/30
                  "
                >
                  <FiUserPlus />
                  Sign Up
                </NavLink>
              </>
            )}
          </div>

          {/* =================================================
              MOBILE MENU BUTTON
          ================================================= */}

          <button
            type="button"
            onClick={() =>
              setMobileMenuOpen((value) => !value)
            }
            className="
              flex h-10 w-10 items-center justify-center
              rounded-xl
              border border-slate-200
              bg-slate-100
              text-slate-700
              transition-all
              hover:bg-slate-200
              dark:border-slate-800
              dark:bg-slate-900
              dark:text-slate-200
            "
            aria-label="Open menu"
          >
            {mobileMenuOpen ? (
              <FiX className="text-xl" />
            ) : (
              <FiMenu className="text-xl" />
            )}
          </button>
        </div>
      </nav>

      {/* =====================================================
          MOBILE MENU
      ===================================================== */}

      {mobileMenuOpen && (
        <div
          className="
            border-t border-slate-200/70
            bg-white/95
            px-4 pb-5 pt-3
            shadow-xl
            backdrop-blur-xl
            dark:border-slate-800
            dark:bg-slate-950/95
            lg:hidden
          "
        >
          <div className="mx-auto max-w-7xl space-y-2">

            {/* NAV LINKS */}

            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={closeMobileMenu}
                  className={({ isActive }) => `
                    flex items-center gap-3
                    rounded-xl
                    px-4 py-3
                    text-sm font-semibold
                    transition-all
                    ${
                      isActive
                        ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                    }
                  `}
                >
                  <Icon className="text-lg" />
                  {link.label}
                </NavLink>
              );
            })}

            {/* HOST BUS */}

            <NavLink
              to="/host-bus"
              onClick={closeMobileMenu}
              className="
                flex items-center justify-center gap-2
                rounded-xl
                bg-emerald-500
                px-4 py-3
                text-sm font-bold
                text-white
                shadow-lg shadow-emerald-500/10
              "
            >
              <FiMapPin />
              Host a Bus
            </NavLink>

            {/* =================================================
                MOBILE AUTH
            ================================================= */}

            <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-800">

              {user ? (
                <div className="space-y-3">

                  {/* USER */}

                  <div
                    className="
                      flex items-center gap-3
                      rounded-xl
                      bg-slate-50
                      p-3
                      dark:bg-slate-900
                    "
                  >
                    {user?.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt="Profile"
                        className="h-10 w-10 rounded-xl object-cover"
                      />
                    ) : (
                      <div
                        className="
                          flex h-10 w-10
                          items-center justify-center
                          rounded-xl
                          bg-blue-500/10
                          font-bold
                          text-blue-500
                        "
                      >
                        {user?.displayName
                          ?.charAt(0)
                          ?.toUpperCase() || "U"}
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-800 dark:text-slate-200">
                        {user?.displayName || "User"}
                      </p>

                      <p className="truncate text-xs text-slate-500">
                        {user?.email || "Signed in"}
                      </p>
                    </div>
                  </div>

                  {/* LOGOUT */}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="
                      flex w-full items-center gap-2
                      rounded-xl
                      px-4 py-3
                      text-left
                      text-sm font-bold
                      text-rose-500
                      transition-colors
                      hover:bg-rose-500/10
                    "
                  >
                    <FiLogOut />
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">

                  <NavLink
                    to="/login"
                    onClick={closeMobileMenu}
                    className="
                      flex items-center justify-center gap-2
                      rounded-xl
                      border border-slate-200
                      px-4 py-3
                      text-sm font-bold
                      text-slate-700
                      dark:border-slate-800
                      dark:text-slate-200
                    "
                  >
                    <FiLogIn />
                    Sign In
                  </NavLink>

                  <NavLink
                    to="/signup"
                    onClick={closeMobileMenu}
                    className="
                      flex items-center justify-center gap-2
                      rounded-xl
                      bg-blue-600
                      px-4 py-3
                      text-sm font-bold
                      text-white
                    "
                  >
                    <FiUserPlus />
                    Sign Up
                  </NavLink>

                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
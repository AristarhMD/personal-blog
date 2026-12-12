import { useState, useEffect } from "react";
import { NavLink } from "react-router";

export default function Header() {
  const [isDark, setIsDark] = useState(() => {
    const prefTheme = localStorage.getItem("prefTheme");
    return prefTheme === null ? null : prefTheme === "dark" ? true : false;
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    isDark === null
      ? handleThemeToggle(
          window.matchMedia("(prefers-color-scheme: dark)").matches
            ? true
            : false,
        )
      : handleThemeToggle(isDark);
  });

  // Mobile menu icons
  const hamburger = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      fill="none"
      viewBox="0 0 20 20"
      className="stroke-n7n0"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M2.5 10h15m-15-5h15m-15 10h15"
      />
    </svg>
  );
  const close = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      fill="none"
      viewBox="0 0 20 20"
      className="stroke-n0n9"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M15 5 5 15M5 5l10 10"
      />
    </svg>
  );

  // Theme toggle icons
  const moon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      fill="none"
      viewBox="0 0 18 18"
    >
      <path
        stroke="#1C1A19"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M15.913 9.664a5.556 5.556 0 1 1-7.577-7.577 6.945 6.945 0 1 0 7.577 7.577Z"
      />
    </svg>
  );
  const sun = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      fill="none"
      viewBox="0 0 18 18"
    >
      <path
        stroke="#FEFEFE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M9 2.055v1.39m0 11.11v1.39M3.444 9H2.056M5.052 5.05l-.983-.982m8.88.982.982-.982m-8.88 8.882-.982.982m8.88-.982.982.982M15.945 9h-1.39m-2.083 0a3.472 3.472 0 1 1-6.944 0 3.472 3.472 0 0 1 6.944 0Z"
      />
    </svg>
  );

  // Functions for btn toggle
  const handleNavToggle = () => setIsOpen((prev) => !prev);

  const closeMenu = () => setIsOpen(false);

  function handleThemeToggle(mode) {
    setIsDark(mode);

    if (mode === true) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      localStorage.setItem("prefTheme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      localStorage.setItem("prefTheme", "light");
    }
  }

  return (
    <>
      <img
        src={
          isDark ? "./images/pattern-dark.svg" : "./images/pattern-light.svg"
        }
        alt="background images"
        className="hidden xl:flex absolute top-0 left-full -translate-x-1/2"
      />

      <img
        src={
          isDark ? "./images/pattern-dark.svg" : "./images/pattern-light.svg"
        }
        alt="background images"
        className="hidden xl:flex absolute top-56.75 right-full translate-x-1/2"
      />
      <header className="pt-4 mb-8 xl:mb-12">
        <div className="mx-auto w-[91.55%] max-w-160 flex flex-col items-center">
          <div className="w-full p-1.5 bg-n0n8 ring-inset ring-1 ring-n2n7 rounded-[10px] flex">
            <img
              src="/images/image-avatar.jpg"
              alt="Avatar of the Paulina"
              className="size-10 rounded-[10px]"
            />

            {/* Mobile nav btn */}
            <button
              type="button"
              className={`ml-auto mr-1.5 cursor-pointer size-10 rounded-[10px] flex items-center justify-center ${isOpen ? "bg-n7n0" : ""} md:hidden`}
              onClick={handleNavToggle}
              aria-expanded={isOpen}
              aria-label="Mobile menu toggler"
            >
              {isOpen ? close : hamburger}
            </button>

            {/* Desktop nav */}
            <nav className="hidden ml-auto mr-5 md:flex items-center gap-6 preset-8 text-neutral-600">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "rounded-sm text-n9n0 relative after:desk-nav-bar focus:ring-offset-2 focus:ring-offset-n1n9 focus:ring-2 focus:ring-blue-800 focus:outline-none"
                    : "rounded-sm focus:ring-offset-2 focus:ring-offset-n1n9 focus:ring-2 focus:ring-blue-800 focus:outline-none relative hover:after:desk-nav-bar"
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/blog"
                className={({ isActive }) =>
                  isActive
                    ? "rounded-sm text-n9n0 relative after:desk-nav-bar focus:ring-offset-2 focus:ring-offset-n1n9 focus:ring-2 focus:ring-blue-800 focus:outline-none"
                    : "rounded-sm focus:ring-offset-2 focus:ring-offset-n1n9 focus:ring-2 focus:ring-blue-800 focus:outline-none relative hover:after:desk-nav-bar"
                }
              >
                <p className="relative z-2">Blog</p>
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? "rounded-sm text-n9n0 relative after:desk-nav-bar focus:ring-offset-2 focus:ring-offset-n1n9 focus:ring-2 focus:ring-blue-800 focus:outline-none"
                    : "rounded-sm focus:ring-offset-2 focus:ring-offset-n1n9 focus:ring-2 focus:ring-blue-800 focus:outline-none relative hover:after:desk-nav-bar"
                }
              >
                About
              </NavLink>

              <NavLink
                to="/newsletter"
                className={({ isActive }) =>
                  isActive
                    ? "rounded-sm text-n9n0 relative after:desk-nav-bar focus:ring-offset-2 focus:ring-offset-n1n9 focus:ring-2 focus:ring-blue-800 focus:outline-none"
                    : "rounded-sm focus:ring-offset-2 focus:ring-offset-n1n9 focus:ring-2 focus:ring-blue-800 focus:outline-none relative hover:after:desk-nav-bar"
                }
              >
                Newsletter
              </NavLink>
            </nav>

            {/* Theme toggler */}
            <button
              type="button"
              className="cursor-pointer rounded-lg size-10 flex items-center justify-center bg-n1n9 ring-inset ring-1 ring-n2n7"
              onClick={() => handleThemeToggle(!isDark)}
              aria-label="Theme toggler"
            >
              {isDark ? sun : moon}
            </button>
          </div>

          {/* Mobile modal */}
          <div
            className={`grid overflow-hidden w-full  ${isOpen ? "grid-rows-[1fr] opacity-100 mt-3 " : "grid-rows-[0fr] opacity-0 mt-0"} ease-in-out transition-all duration-300 `}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="mt-3 bg-n0n8 ring-inset ring-1 ring-n2n7 shadow-mob-nav p-3 rounded-[10px] w-full">
                <nav className="flex flex-col items-start gap-1.5 preset-7 text-neutral-600">
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      isActive ? "preset-6 text-n9n0" : ""
                    }
                    onClick={closeMenu}
                  >
                    Home
                  </NavLink>
                  <hr className="w-full border-n2n7" />
                  <NavLink
                    to="/blog"
                    className={({ isActive }) =>
                      isActive ? "preset-6 text-n9n0" : ""
                    }
                    onClick={closeMenu}
                  >
                    Blog
                  </NavLink>
                  <hr className="w-full border-n2n7" />

                  <NavLink
                    to="/about"
                    className={({ isActive }) =>
                      isActive ? "preset-6 text-n9n0" : ""
                    }
                    onClick={closeMenu}
                  >
                    About
                  </NavLink>
                  <hr className="w-full border-n2n7" />

                  <NavLink
                    to="/newsletter"
                    className={({ isActive }) =>
                      isActive ? "preset-6 text-n9n0" : ""
                    }
                    onClick={closeMenu}
                  >
                    Newsletter
                  </NavLink>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

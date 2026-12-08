import { useState } from "react";
import { NavLink } from "react-router";

export default function Header() {
  const [isDark, setIsDark] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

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
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1.5"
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
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1.5"
        d="M9 2.055v1.39m0 11.11v1.39M3.444 9H2.056M5.052 5.05l-.983-.982m8.88.982.982-.982m-8.88 8.882-.982.982m8.88-.982.982.982M15.945 9h-1.39m-2.083 0a3.472 3.472 0 1 1-6.944 0 3.472 3.472 0 0 1 6.944 0Z"
      />
    </svg>
  );

  const handleNavToggle = () => setIsOpen((prev) => !prev);

  return (
    <header className="pt-4">
      <div className="mx-auto w-[92.53%] flex flex-col items-center">
        <div className="w-full p-1.5 bg-neutral-0 ring-inset ring-1 ring-neutral-200 rounded-[10px] flex">
          <img
            src="/images/image-avatar.jpg"
            alt="Avatar of the Paulina"
            className="size-10 rounded-[10px]"
          />

          {/* Mobile nav btn */}
          <button
            type="button"
            className="ml-auto mr-1.5 cursor-pointer"
            onClick={handleNavToggle}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="#34302D"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M2.5 10h15m-15-5h15m-15 10h15"
              />
            </svg>
          </button>

          {/* Theme toggler */}
          <button
            type="button"
            className="cursor-pointer rounded-lg size-10 flex items-center justify-center bg-neutral-100 ring-inset ring-1 ring-neutral-200"
          >
            {isDark ? sun : moon}
          </button>
        </div>

        {/* Mobile modal */}
        <div
          className={`grid overflow-hidden w-full  ${isOpen ? "grid-rows-[0fr] opacity-0 mt-0" : "grid-rows-[1fr] opacity-100 mt-3"} ease-in-out transition-all duration-300 `}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="mt-3 bg-neutral-0 ring-inset ring-1 ring-neutral-200 shadow-mob-nav p-3 rounded-[10px] w-full">
              <nav className="flex flex-col items-start gap-1.5 preset-7 text-neutral-600">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive ? "preset-6 text-neutral-900" : ""
                  }
                >
                  Home
                </NavLink>
                <hr className="w-full border-neutral-200" />
                <NavLink
                  to="/blog"
                  className={({ isActive }) =>
                    isActive ? "preset-6 text-neutral-900" : ""
                  }
                >
                  Blog
                </NavLink>
                <hr className="w-full border-neutral-200" />

                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    isActive ? "preset-6 text-neutral-900" : ""
                  }
                >
                  About
                </NavLink>
                <hr className="w-full border-neutral-200" />

                <NavLink
                  to="/newsletter"
                  className={({ isActive }) =>
                    isActive ? "preset-6 text-neutral-900" : ""
                  }
                >
                  Newsletter
                </NavLink>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

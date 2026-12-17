import { useEffect, useState, useRef } from "react";

import { styles } from "../../constants/styles";
import { navLinks } from "../../constants";
import { logo } from "../../assets";
import { config } from "../../constants/config";
import ThemeToggle from "./ThemeToggle";

type NavbarProps = {
  activeSection?: string | null;
  contactOpen?: boolean;
};

const MenuIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const Navbar = ({ activeSection = null, contactOpen = false }: NavbarProps) => {
  const [active, setActive] = useState<string | null>("home");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number>(0);

  // Standalone routes keep their own active item; Home follows the visible section.
  const followsScroll = !activeSection || activeSection === "home";

  useEffect(() => {
    const updateActiveSection = () => {
      rafRef.current = 0;
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 100);

      if (!followsScroll) return;

      const main = document.querySelector("main");
      if (!main) return;

      const viewportHeight = window.innerHeight;
      const navBottom = navRef.current?.getBoundingClientRect().bottom ?? 76;
      const readingLine = navBottom + Math.max(0, viewportHeight - navBottom) * 0.25;
      const maxScroll = document.documentElement.scrollHeight - viewportHeight;

      let current = "home";
      if (scrollTop > 8) {
        for (const link of navLinks) {
          const section = document.getElementById(link.id);
          if (section && main.contains(section) && section.getBoundingClientRect().top <= readingLine) {
            current = link.id;
          }
        }
        // Keep the final navigation item selected while reading the profile/footer.
        if (maxScroll > 8 && scrollTop >= maxScroll - 4 && main.querySelector("#contact")) {
          current = "contact";
        }
      }
      setActive(current);
    };

    const scheduleUpdate = () => {
      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(updateActiveSection);
      }
    };

    const main = document.querySelector("main");
    const observer = typeof ResizeObserver !== "undefined" && main
      ? new ResizeObserver(scheduleUpdate)
      : null;
    if (observer && main) observer.observe(main);

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer?.disconnect();
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, [activeSection, followsScroll]);

  // Close mobile drawer on Escape, outside click, or when resizing to desktop width.
  useEffect(() => {
    if (!toggle) return;

    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (navRef.current && event.target instanceof Node && !navRef.current.contains(event.target)) {
        setToggle(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setToggle(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setToggle(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick, { passive: true });
    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, [toggle]);

  const displayedActive = contactOpen ? "contact" : followsScroll ? active : activeSection;

  return (
    <nav
      ref={navRef}
      aria-label="Main Navigation"
      className={`${
        styles.paddingX
      } fixed top-0 z-50 flex w-full items-center py-4 lg:py-5 transition-all duration-500 ${
        scrolled
          ? "nav-scrolled backdrop-blur-xl border-b shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3">
        <a
          href="#home"
          className="flex items-center gap-2 group shrink-0"
          aria-label={`${config.html.title} - Back to top`}
          onClick={() => setToggle(false)}
        >
          <div className="relative shrink-0">
            <img src={logo} alt="" className="h-8 w-8 sm:h-9 sm:w-9 object-contain transition-transform duration-300 group-hover:scale-110" />
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ boxShadow: '0 0 15px rgba(0, 240, 255, 0.4)' }} />
          </div>
          <p className="flex cursor-pointer whitespace-nowrap text-[16px] sm:text-[18px] font-bold text-white group-hover:text-accent-cyan transition-colors duration-300">
            {config.html.title}
          </p>
        </a>

        {/* Desktop navigation */}
        <ul className="hidden list-none flex-row items-center gap-6 xl:gap-10 lg:flex">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`nav-underline ${
                displayedActive === nav.id ? "active" : ""
              } cursor-pointer whitespace-nowrap text-[15px] xl:text-[16px] font-medium transition-all duration-300 ${
                displayedActive === nav.id
                  ? "nav-link-active"
                  : "text-secondary hover:text-white"
              }`}
            >
              <a href={`#${nav.id}`} data-nav-link="true" aria-current={displayedActive === nav.id ? (followsScroll ? "location" : "page") : undefined}>
                {nav.title}
              </a>
            </li>
          ))}
        </ul>

        {/* Theme toggle — desktop */}
        <div className="hidden lg:flex items-center ml-4 xl:ml-6 pl-4 xl:pl-6 shrink-0" style={{ borderLeft: '1px solid rgba(255,255,255,0.08)' }}>
          <ThemeToggle />
        </div>

        {/* Mobile / tablet controls */}
        <div className="flex items-center justify-end gap-3 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="mobile-nav-toggle flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent-cyan/50 cursor-pointer"
            aria-label={toggle ? "Close Navigation Menu" : "Open Navigation Menu"}
            aria-expanded={toggle}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setToggle((prev) => !prev)}
          >
            {toggle ? <CloseIcon /> : <MenuIcon />}
          </button>

          {/* Mobile menu drawer */}
          <div
            id="mobile-navigation-drawer"
            aria-hidden={!toggle}
            className={`mobile-nav-drawer ${
              !toggle
                ? "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                : "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            } fixed right-4 left-4 xs:left-auto xs:w-[240px] top-[72px] z-50 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl p-5 transition-all duration-200 origin-top-right`}
          >
            <ul className="flex flex-1 list-none flex-col items-stretch gap-1.5">
              {navLinks.map((nav) => {
                const isActive = displayedActive === nav.id;
                return (
                  <li
                    key={nav.id}
                    className={`mobile-nav-item ${isActive ? "active" : ""}`}
                  >
                    <a
                      href={`#${nav.id}`}
                      data-nav-link="true"
                      tabIndex={toggle ? 0 : -1}
                      aria-current={isActive ? (followsScroll ? "location" : "page") : undefined}
                      onClick={() => setToggle(false)}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[16px] font-medium transition-colors duration-200 ${
                        isActive
                          ? "nav-link-active mobile-nav-link-active"
                          : "text-secondary hover:text-white"
                      }`}
                    >
                      <span>{nav.title}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/* ─── Nav items ─────────────────────────────────────────── */
const NAV_ITEMS = [
  { label: "Home",       href: "#home" },
  { label: "About",      href: "#about" },
  { label: "Skills",     href: "#skills" },
  { label: "Projects",   href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact",    href: "#contact" },
] as const;

/* ─── Hook: active section via IntersectionObserver ─────── */
function useActiveSection() {
  const [active, setActive] = useState<string>("#home");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    NAV_ITEMS.forEach(({ href }) => {
      const id = href.replace("#", "");
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(href);
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return active;
}

/* ─── Component ─────────────────────────────────────────── */
export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const navRef                    = useRef<HTMLDivElement>(null);
  const active                    = useActiveSection();

  /* scroll shadow */
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  /* close menu on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* close menu on resize */
  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const scrollTo = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-5 animate-navbar">
      <nav
        ref={navRef}
        className={[
          "w-full max-w-3xl rounded-2xl transition-all duration-300 glass-nav",
          scrolled ? "shadow-[0_8px_32px_rgba(0,0,0,0.10)] py-2.5 px-5"
                   : "shadow-[0_2px_12px_rgba(0,0,0,0.06)] py-3 px-5",
        ].join(" ")}
      >
        {/* ── Top bar ── */}
        <div className="flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => scrollTo(e, "#home")}
            className="flex items-center gap-2 group select-none"
          >
            <span className="w-2 h-2 rounded-full bg-[#2563EB] transition-transform duration-300 group-hover:scale-125" />
            <span className="font-heading font-bold text-[15px] text-[#0A0A0A]">
              Portofolio<span className="text-[#2563EB]">.</span>
            </span>
          </a>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-0.5">
            {NAV_ITEMS.map(({ label, href }) => {
              const isActive = active === href;
              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => scrollTo(e, href)}
                    aria-current={isActive ? "page" : undefined}
                    className={[
                      "relative px-3 py-1.5 text-[13px] font-medium rounded-lg",
                      "transition-all duration-150 select-none font-body",
                      isActive
                        ? "text-[#2563EB] bg-[rgba(37,99,235,0.07)]"
                        : "text-[#4B5563] hover:text-[#0A0A0A] hover:bg-[rgba(0,0,0,0.04)]",
                    ].join(" ")}
                  >
                    {label}
                    {isActive && (
                      <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#2563EB]" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <a
            href="#contact"
            onClick={(e) => scrollTo(e, "#contact")}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl
                       text-[13px] font-medium font-body bg-[#0A0A0A] text-white
                       hover:bg-[#2563EB] transition-colors duration-200 select-none"
          >
            Hire me
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                stroke="currentColor" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((p) => !p)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-xl
                       hover:bg-[rgba(0,0,0,0.05)] transition-colors duration-150 gap-[5px]"
          >
            <span className={[
              "block w-5 h-[1.5px] bg-[#0A0A0A] rounded-full transition-all duration-300",
              menuOpen ? "translate-y-[6.5px] rotate-45" : "",
            ].join(" ")} />
            <span className={[
              "block w-5 h-[1.5px] bg-[#0A0A0A] rounded-full transition-all duration-300",
              menuOpen ? "opacity-0 scale-x-0" : "",
            ].join(" ")} />
            <span className={[
              "block w-5 h-[1.5px] bg-[#0A0A0A] rounded-full transition-all duration-300",
              menuOpen ? "-translate-y-[6.5px] -rotate-45" : "",
            ].join(" ")} />
          </button>
        </div>

        {/* ── Mobile menu ── */}
        {menuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-[rgba(0,0,0,0.06)] animate-mobile-menu">
            <ul className="flex flex-col gap-0.5">
              {NAV_ITEMS.map(({ label, href }, i) => {
                const isActive = active === href;
                return (
                  <li
                    key={href}
                    className="animate-slide-in"
                    style={{ animationDelay: `${i * 35}ms` }}
                  >
                    <a
                      href={href}
                      onClick={(e) => scrollTo(e, href)}
                      aria-current={isActive ? "page" : undefined}
                      className={[
                        "flex items-center justify-between px-3 py-2.5 rounded-xl",
                        "text-[14px] font-medium font-body transition-colors duration-150",
                        isActive
                          ? "text-[#2563EB] bg-[rgba(37,99,235,0.06)]"
                          : "text-[#374151] hover:text-[#0A0A0A] hover:bg-[rgba(0,0,0,0.04)]",
                      ].join(" ")}
                    >
                      {label}
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Mobile CTA */}
            <a
              href="#contact"
              onClick={(e) => scrollTo(e, "#contact")}
              className="mt-3 flex items-center justify-center w-full py-2.5 rounded-xl
                         bg-[#0A0A0A] text-white text-[13.5px] font-medium font-body
                         hover:bg-[#2563EB] transition-colors duration-200"
            >
              Let&apos;s work together
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
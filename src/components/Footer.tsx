"use client";

import { motion } from "framer-motion";

const NAV_LINKS = [
  { label: "Home",         href: "#home" },
  { label: "About",        href: "#about" },
  { label: "Skills",       href: "#skills" },
  { label: "Experience",   href: "#experience" },
  { label: "Projects",     href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact",      href: "#contact" },
];

export default function Footer() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="border-t border-[rgba(0,0,0,0.06)] bg-white">
      <div className="section-container py-10">

        {/* Top: Logo + Nav */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start
                        justify-between gap-6 mb-8">

          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => scrollTo(e, "#home")}
            className="flex items-center gap-2 group select-none flex-shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-[#2563EB] transition-transform duration-300 group-hover:scale-125" />
            <span className="font-heading font-bold text-[15px] text-[#0A0A0A]">
              Portofolio<span className="text-[#2563EB]">.</span>
            </span>
          </a>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-1.5">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => scrollTo(e, href)}
                className="font-body text-[12.5px] text-[#9CA3AF] hover:text-[#2563EB]
                           transition-colors duration-150"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="h-px bg-[rgba(0,0,0,0.06)] mb-6" />

        {/* Bottom: Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-[12px] text-[#C4C9D4] text-center sm:text-left">
            © 2026 Tegar Muhammad Izzuddin. Built with{" "}
            <span className="text-[#9CA3AF]">React & Next.js</span>.
          </p>

          {/* Back to top */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ y: -2 }}
            className="flex items-center gap-1.5 font-body text-[11.5px] text-[#9CA3AF]
                       hover:text-[#2563EB] transition-colors duration-150"
          >
            Back to top
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M6 9.5V2.5M2.5 6l3.5-3.5L9.5 6"
                stroke="currentColor" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
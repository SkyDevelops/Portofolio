"use client";

import { useEffect, useState } from "react";

const PHOTOS = [
  { src: "/images/photo1.jpg", alt: "Tegar – photo 1" },
  { src: "/images/photo2.jpg", alt: "Tegar – photo 2" },
  { src: "/images/photo3.jpg", alt: "Tegar – photo 3" },
];

const INTERVAL_MS = 3200;

function PhotoCarousel() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setPrev(current);
      setFading(true);
      setCurrent((c) => (c + 1) % PHOTOS.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [current]);

  useEffect(() => {
    if (!fading) return;
    const t = setTimeout(() => {
      setPrev(null);
      setFading(false);
    }, 700);
    return () => clearTimeout(t);
  }, [fading]);

  return (
    <div className="relative w-full aspect-[4/5] max-w-[340px] mx-auto select-none">
      <div className="absolute -inset-3 rounded-[2rem] border border-[rgba(37,99,235,0.18)] z-0" />
      <div className="absolute -inset-6 rounded-[2.5rem] border border-[rgba(37,99,235,0.07)] z-0" />
      <span className="absolute -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-[#2563EB] z-10" />
      <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 rounded-full bg-[#2563EB] z-10" />
      <span className="absolute -top-1.5 -right-1.5 w-2 h-2 rounded-full border-2 border-[#2563EB] z-10" />
      <span className="absolute -bottom-1.5 -left-1.5 w-2 h-2 rounded-full border-2 border-[#2563EB] z-10" />
      <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
        {prev !== null && (
          <img
            key={`prev-${prev}`}
            src={PHOTOS[prev].src}
            alt={PHOTOS[prev].alt}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ animation: "photoFadeOut 0.7s ease forwards", zIndex: 1 }}
          />
        )}
        <img
          key={`curr-${current}`}
          src={PHOTOS[current].src}
          alt={PHOTOS[current].alt}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ animation: "photoFadeIn 0.7s ease forwards", zIndex: 2 }}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[rgba(0,0,0,0.25)] to-transparent z-10" />
      </div>
      <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {PHOTOS.map((_, i) => (
          <button
            key={i}
            onClick={() => { setPrev(current); setCurrent(i); setFading(true); }}
            aria-label={`Go to photo ${i + 1}`}
            className={[
              "rounded-full transition-all duration-300",
              i === current
                ? "w-5 h-1.5 bg-[#2563EB]"
                : "w-1.5 h-1.5 bg-[rgba(0,0,0,0.2)] hover:bg-[rgba(37,99,235,0.5)]",
            ].join(" ")}
          />
        ))}
      </div>
      <div className="absolute -top-4 -right-4 z-20 flex items-center gap-1.5
                      px-3 py-1.5 rounded-full bg-white shadow-[0_4px_16px_rgba(0,0,0,0.10)]
                      border border-[rgba(0,0,0,0.06)]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
        <span className="text-[11px] font-medium text-[#374151] font-body">Open to work</span>
      </div>
      <style>{`
        @keyframes photoFadeIn {
          from { opacity: 0; transform: scale(1.03); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes photoFadeOut {
          from { opacity: 1; transform: scale(1); }
          to   { opacity: 0; transform: scale(0.97); }
        }
      `}</style>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center section-container pt-28 pb-16"
    >
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-8 items-center">

        {/* Left: Text content */}
        <div className="flex flex-col gap-6 order-2 md:order-1">

          {/* Tag */}
          <div
            className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full
                       border border-[rgba(37,99,235,0.25)] bg-[rgba(37,99,235,0.05)]"
            style={{ animation: "fadeInUp 0.5s 0.1s both" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
            <span className="text-[#2563EB] text-[11px] font-semibold tracking-widest uppercase font-body">
              Informatics Student &amp; AI Developer
            </span>
          </div>

          {/* Name */}
          <div style={{ animation: "fadeInUp 0.5s 0.2s both" }}>
            <p className="font-body text-sm text-[#9CA3AF] mb-1 tracking-wide">
              Hello, I&apos;m
            </p>
            <h1 className="font-heading text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-[1.05] tracking-tight text-[#0A0A0A]">
              Tegar Muhammad
              <br />
              <span className="text-[#2563EB]">Izzuddin</span>
            </h1>
          </div>

          {/* Meta info */}
          <div
            className="flex flex-wrap gap-x-4 gap-y-1"
            style={{ animation: "fadeInUp 0.5s 0.3s both" }}
          >
            {[
              { label: "NPM",     value: "06.2023.1.07712" },
              { label: "Jurusan", value: "Informatika" },
              { label: "Kampus",  value: "ITATS" },
            ].map(({ label, value }) => (
              <span key={label} className="font-body text-[13px] text-[#6B7280]">
                <span className="text-[#9CA3AF]">{label}:</span>{" "}
                <span className="text-[#374151] font-medium">{value}</span>
              </span>
            ))}
          </div>

          {/* Description */}
          <p
            className="font-body text-[#6B7280] text-base leading-relaxed max-w-md"
            style={{ animation: "fadeInUp 0.5s 0.35s both" }}
          >
            Building intelligent systems, modern web applications, and
            AI-powered digital experiences.
          </p>

          {/* Buttons */}
          <div
            className="flex flex-wrap gap-3 pt-1"
            style={{ animation: "fadeInUp 0.5s 0.45s both" }}
          >
            <a
              href="#projects"
              className="px-5 py-2.5 bg-[#2563EB] text-white text-sm font-medium font-body
                         rounded-xl hover:bg-[#1d4ed8] transition-colors duration-200
                         shadow-[0_4px_14px_rgba(37,99,235,0.35)]"
            >
              View Projects
            </a>
            <a
              href="/cv.pdf"
              download
              className="px-5 py-2.5 border border-[rgba(0,0,0,0.12)] text-[#0A0A0A] text-sm
                         font-medium font-body rounded-xl hover:border-[#2563EB]
                         hover:text-[#2563EB] transition-colors duration-200 flex items-center gap-2"
            >
              Download CV
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                <path d="M6.5 1v8M3 6.5l3.5 3.5 3.5-3.5M2 11h9"
                  stroke="currentColor" strokeWidth="1.4"
                  strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 bg-[#F3F4F6] text-[#374151] text-sm font-medium
                         font-body rounded-xl hover:bg-[#E5E7EB] transition-colors duration-200"
            >
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div
            className="flex items-center gap-3 pt-2"
            style={{ animation: "fadeInUp 0.5s 0.55s both" }}
          >
            {[
              {
                href: "https://github.com/SkyDevelops",
                label: "GitHub",
                icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                ),
              },
              {
                href: "https://www.linkedin.com/in/tegar-mi-250969408",
                label: "LinkedIn",
                icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                ),
              },
              {
                href: "mailto:tegarmi839@gmail.com",
                label: "Email",
                icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M2 7l10 7 10-7" />
                  </svg>
                ),
              },
            ].map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-xl flex items-center justify-center
                           text-[#6B7280] border border-[rgba(0,0,0,0.08)]
                           hover:text-[#2563EB] hover:border-[#2563EB]
                           transition-colors duration-150"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Right: Photo carousel */}
        <div
          className="flex justify-center md:justify-end order-1 md:order-2 pb-10 md:pb-0"
          style={{ animation: "fadeInUp 0.6s 0.2s both" }}
        >
          <PhotoCarousel />
        </div>
      </div>
    </section>
  );
}
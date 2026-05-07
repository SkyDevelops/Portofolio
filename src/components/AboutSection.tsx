"use client";

import { useEffect, useRef, useState } from "react";

/* ─── Timeline data — sesuai gambar ─────────────────────── */
const TIMELINE = [
  {
    year: "2023",
    title: "Masuk ITATS",
    desc: "Memulai perjalanan akademik di Institut Adhi Tama Surabaya, jurusan Informatika.",
    accent: true,
  },
  {
    year: "2024",
    title: "Belajar Web Development dan OOP menggunakan PHP & Laravel",
    desc: "Mendalami HTML, CSS, JavaScript, React, Next.js, dan PHP dengan Laravel. Serta Mulai membangun project pertama yaitu aplikasi POS Vape Store.",
    accent: false,
  },
  {
    year: "2025",
    title: "Basis Data & Computer Vision",
    desc: "Mempelajari konsep basis data dan penerapan Computer Vision dalam proyek. Dimana saya membuat sebuah proyek deteksi tanaman herbal.",
    accent: false,
  },
  {
    year: "2026",
    title: "Saya mengambil jurusan AI dan fokus pada pembelajaran deep learning serta sistem temu kembali informasi.",
    desc: "Saya mulai membangun proyek dengan menggunakan YOLO untuk deteksi objek dan mengintegrasikan model AI ke dalam aplikasi web. Mengembangkan portofolio dengan proyek-proyek yang menampilkan kemampuan AI, seperti sistem rekomendasi, dan deteksi objek.",
    accent: false,
  },
];

/* ─── Interest cards data ───────────────────────────────── */
const INTERESTS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2a10 10 0 110 20 10 10 0 010-20z" />
        <path d="M12 8v4l3 3" strokeLinecap="round" />
        <path d="M2 12h3M19 12h3M12 2v3M12 19v3" strokeLinecap="round" />
      </svg>
    ),
    label: "AI Development",
    desc: "Computer Vision, NLP, dan integrasi model AI ke produk.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" strokeLinecap="round" />
        <path d="M7 8l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 14h4" strokeLinecap="round" />
      </svg>
    ),
    label: "Web Development",
    desc: "React, Next.js, TypeScript, dan modern web stack.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" strokeLinecap="round" strokeWidth="2.5" />
        <path d="M9 6h6M9 9h4" strokeLinecap="round" />
      </svg>
    ),
    label: "Mobile Development",
    desc: "Flutter, React Native, dan cross-platform apps.",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function TimelineItem({
  year, title, desc, accent, index, visible,
}: {
  year: string; title: string; desc: string;
  accent: boolean; index: number; visible: boolean;
}) {
  return (
    <div
      className="relative flex gap-6 group"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(18px)",
        transition: `opacity 0.5s ${index * 0.1 + 0.1}s, transform 0.5s ${index * 0.1 + 0.1}s`,
      }}
    >
      <div className="flex flex-col items-center">
        <div className={[
          "w-3 h-3 rounded-full mt-1 flex-shrink-0 transition-transform duration-300 group-hover:scale-125",
          accent ? "bg-[#2563EB] shadow-[0_0_0_3px_rgba(37,99,235,0.15)]" : "bg-[#D1D5DB] border-2 border-white ring-1 ring-[#E5E7EB]",
        ].join(" ")} />
        <div className="w-px flex-1 mt-2 bg-[#E5E7EB]" />
      </div>

      <div className="pb-8 flex-1">
        <span className={[
          "inline-block text-xs font-semibold font-body tracking-widest uppercase mb-1.5 px-2 py-0.5 rounded-md",
          accent
            ? "text-[#2563EB] bg-[rgba(37,99,235,0.08)]"
            : "text-[#9CA3AF] bg-[#F3F4F6]",
        ].join(" ")}>
          {year}
        </span>
        <h3 className="font-heading text-[15px] font-bold text-[#0A0A0A] mb-1">
          {title}
        </h3>
        <p className="font-body text-[13.5px] text-[#6B7280] leading-relaxed">
          {desc}
        </p>
      </div>
    </div>
  );
}

export default function AboutSection() {
  const intro = useInView(0.1);
  const timeline = useInView(0.1);
  const cards = useInView(0.1);

  return (
    <section id="about" className="py-24 section-container">

      <div className="flex items-center gap-3 mb-12">
        <span className="w-6 h-px bg-[#2563EB]" />
        <span className="font-body text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
          About Me
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* Left: Bio + Interests */}
        <div ref={intro.ref}>
          <h2
            className="font-heading text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-tight text-[#0A0A0A] mb-5"
            style={{
              opacity: intro.visible ? 1 : 0,
              transform: intro.visible ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.5s 0.05s, transform 0.5s 0.05s",
            }}
          >
            Passionate about building{" "}
            <span className="text-[#2563EB]">the future</span>
          </h2>

          {[
            "Saya adalah seorang mahasiswa Informatika di ITATS dengan minat mendalam dalam bidang AI, khususnya Computer Vision.",
            "Saya sedang mengembangkan kemampuan dalam bidang Computer Vision dan Deep Learning.",
            "Saya bersemangat untuk menerapkan pengetahuan saya dalam proyek-proyek nyata yang dapat memberikan dampak positif.",
          ].map((text, i) => (
            <p
              key={i}
              className="font-body text-[#6B7280] text-[15px] leading-relaxed mb-4"
              style={{
                opacity: intro.visible ? 1 : 0,
                transform: intro.visible ? "translateY(0)" : "translateY(12px)",
                transition: `opacity 0.5s ${0.1 + i * 0.08}s, transform 0.5s ${0.1 + i * 0.08}s`,
              }}
            >
              {text}
            </p>
          ))}

          <div
            ref={cards.ref}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8"
          >
            {INTERESTS.map(({ icon, label, desc }, i) => (
              <div
                key={label}
                className="p-4 rounded-2xl border border-[rgba(0,0,0,0.07)] bg-white
                           hover:border-[rgba(37,99,235,0.25)] hover:shadow-[0_4px_20px_rgba(37,99,235,0.08)]
                           transition-all duration-200 group cursor-default"
                style={{
                  opacity: cards.visible ? 1 : 0,
                  transform: cards.visible ? "translateY(0)" : "translateY(14px)",
                  transition: `opacity 0.45s ${i * 0.08}s, transform 0.45s ${i * 0.08}s`,
                }}
              >
                <div className="text-[#6B7280] group-hover:text-[#2563EB] transition-colors duration-200 mb-2.5">
                  {icon}
                </div>
                <p className="font-heading text-[13px] font-bold text-[#0A0A0A] mb-1">
                  {label}
                </p>
                <p className="font-body text-[12px] text-[#9CA3AF] leading-snug">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Timeline */}
        <div ref={timeline.ref}>
          <h3
            className="font-heading text-[13px] font-bold tracking-widest uppercase text-[#9CA3AF] mb-8"
            style={{
              opacity: timeline.visible ? 1 : 0,
              transition: "opacity 0.4s 0.05s",
            }}
          >
            Learning Journey
          </h3>

          <div>
            {TIMELINE.map((item, i) => (
              <TimelineItem
                key={item.year}
                {...item}
                index={i}
                visible={timeline.visible}
              />
            ))}
          </div>

          <div
            className="mt-2 p-4 rounded-2xl bg-[rgba(37,99,235,0.04)] border border-[rgba(37,99,235,0.15)]
                       flex items-start gap-3"
            style={{
              opacity: timeline.visible ? 1 : 0,
              transform: timeline.visible ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 0.5s 0.55s, transform 0.5s 0.55s",
            }}
          >
            <span className="w-2 h-2 rounded-full bg-[#22c55e] mt-1.5 flex-shrink-0 animate-pulse" />
            <div>
              <p className="font-body text-[13px] font-semibold text-[#0A0A0A] mb-0.5">
                Currently building
              </p>
              <p className="font-body text-[12.5px] text-[#6B7280]">
                AI-powered portfolio &amp; Computer Vision projects menggunakan YOLO + React
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
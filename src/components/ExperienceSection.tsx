"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

type ExpType = "organisasi" | "freelance" | "project" | "internship" | "kompetisi";

interface Experience {
  type:     ExpType;
  period:   string;
  title:    string;
  org:      string;
  desc:     string;
  tags:     string[];
  current?: boolean;
}

const TYPE_CONFIG: Record<ExpType, { label: string; color: string; bg: string }> = {
  organisasi: { label: "Organisasi",  color: "#7c3aed", bg: "rgba(124,58,237,0.08)" },
  freelance:  { label: "Freelance",   color: "#059669", bg: "rgba(5,150,105,0.08)"  },
  project:    { label: "Project",     color: "#2563EB", bg: "rgba(37,99,235,0.08)"  },
  internship: { label: "Internship",  color: "#d97706", bg: "rgba(217,119,6,0.08)"  },
  kompetisi:  { label: "Kompetisi",   color: "#dc2626", bg: "rgba(220,38,38,0.08)"  },
};

const EXPERIENCES: Experience[] = [
  {
    type:    "freelance",
    period:  "2024 – Sekarang",
    title:   "Freelance Web Developer",
    org:     "Independent",
    desc:    "Membangun website company profile, landing page, dan dashboard sederhana untuk klien UMKM lokal menggunakan HTML/CSS, Laravel, dan Next.js.",
    tags:    ["Next.js", "Laravel", "Tailwind CSS"],
    current: true,
  },
  {
    type:   "project",
    period: "2024",
    title:  "Smart Attendance System",
    org:    "Project Kuliah – ITATS",
    desc:   "Sistem absensi berbasis face recognition menggunakan Python dan YOLO. Terintegrasi dengan database MySQL dan dashboard web real-time.",
    tags:   ["Python", "YOLO", "OpenCV", "MySQL"],
  },
  {
    type:   "internship",
    period: "2025",
    title:  "Junior AI Developer Intern",
    org:    "Nama Perusahaan / Startup",
    desc:   "Magang di bidang pengembangan model AI untuk deteksi objek. Membantu training model YOLO dan evaluasi performa dataset.",
    tags:   ["AI/ML", "YOLO", "Python", "Data Annotation"],
  },
  {
    type:   "kompetisi",
    period: "2025",
    title:  "Peserta – Gemastik / Hackathon",
    org:    "Nama Kompetisi",
    desc:   "Berpartisipasi dalam kompetisi tingkat nasional kategori pemrograman / pengembangan aplikasi. Masuk tahap final / penerima penghargaan.",
    tags:   ["Competitive", "Teamwork", "Problem Solving"],
  },
  {
    type:    "organisasi",
    period:  "2023 – Sekarang",
    title:   "Anggota Himpunan Mahasiswa Informatika",
    org:     "ITATS – Surabaya",
    desc:    "Aktif dalam kegiatan divisi teknologi, membantu pengembangan platform digital internal dan mengelola dokumentasi proyek mahasiswa.",
    tags:    ["Kepemimpinan", "Teamwork", "Event Organizer"],
    current: true,
  },
];

const TABS: { key: ExpType | "all"; label: string }[] = [
  { key: "all",        label: "Semua" },
  { key: "freelance",  label: "Freelance" },
  { key: "project",    label: "Project" },
  { key: "internship", label: "Internship" },
  { key: "kompetisi",  label: "Kompetisi" },
];

const STATS = [
  { value: "3+",  label: "Years Learning",    icon: "📅" },
  { value: "10+", label: "Projects Built",    icon: "🚀" },
  { value: "5+",  label: "Happy Clients",     icon: "🤝" },
  { value: "2+",  label: "Competitions",      icon: "🏆" },
];

const TECH_STACK = [
  { name: "Python",     color: "#3b82f6" },
  { name: "Next.js",    color: "#0A0A0A" },
  { name: "YOLO",       color: "#ef4444" },
  { name: "Laravel",    color: "#f97316" },
  { name: "React",      color: "#06b6d4" },
  { name: "Flutter",    color: "#2563EB" },
  { name: "MySQL",      color: "#f59e0b" },
  { name: "OpenCV",     color: "#22c55e" },
  { name: "Tailwind",   color: "#6366f1" },
  { name: "TypeScript", color: "#3b82f6" },
];

const HIGHLIGHTS = [
  {
    icon: "🎓",
    title: "Aktif Kuliah",
    desc:  "Informatika – ITATS Surabaya, angkatan 2023",
  },
  {
    icon: "🤖",
    title: "AI Enthusiast",
    desc:  "Fokus Computer Vision & integrasi AI ke produk nyata",
  },
  {
    icon: "💡",
    title: "Open to Work",
    desc:  "Siap untuk kolaborasi, internship, atau freelance project",
  },
];

function TimelineCard({ exp, index }: { exp: Experience; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const cfg    = TYPE_CONFIG[exp.type];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex gap-5 group"
    >
      <div className="flex flex-col items-center flex-shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.35, delay: index * 0.08 + 0.15, type: "spring" }}
          className="w-3 h-3 rounded-full mt-[5px] border-2 border-white flex-shrink-0 transition-transform duration-300 group-hover:scale-125"
          style={{ backgroundColor: cfg.color, boxShadow: `0 0 0 3px ${cfg.bg}` }}
        />
        <div className="w-px flex-1 mt-2 bg-[#E5E7EB]" />
      </div>

      <div className="pb-8 flex-1">
        <div className="p-5 rounded-2xl border border-[rgba(0,0,0,0.07)] bg-white hover:border-[rgba(0,0,0,0.12)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-200">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="text-[10px] font-semibold font-body uppercase tracking-wider px-2 py-0.5 rounded-md"
                style={{ color: cfg.color, backgroundColor: cfg.bg }}
              >
                {cfg.label}
              </span>
              {exp.current && (
                <span className="flex items-center gap-1 text-[10px] font-medium font-body text-[#059669] bg-[rgba(5,150,105,0.08)] px-2 py-0.5 rounded-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
                  Aktif
                </span>
              )}
            </div>
            <span className="font-body text-[12px] text-[#9CA3AF] font-medium">{exp.period}</span>
          </div>
          <h3 className="font-heading text-[15px] font-bold text-[#0A0A0A] mb-0.5">{exp.title}</h3>
          <p className="font-body text-[12.5px] text-[#6B7280] mb-3 font-medium">{exp.org}</p>
          <p className="font-body text-[13.5px] text-[#6B7280] leading-relaxed mb-3">{exp.desc}</p>
          <div className="flex flex-wrap gap-1.5">
            {exp.tags.map((t) => (
              <span key={t} className="px-2 py-0.5 text-[11px] font-medium font-body bg-[#F9FAFB] border border-[#E5E7EB] text-[#6B7280] rounded-lg">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function RightPanel() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="flex flex-col gap-5">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="p-5 rounded-2xl border border-[rgba(0,0,0,0.07)] bg-white"
      >
        <p className="font-heading text-[11px] font-bold tracking-widest uppercase text-[#9CA3AF] mb-4">
          Quick Stats
        </p>
        <div className="grid grid-cols-2 gap-3">
          {STATS.map(({ value, label, icon }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.35, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start p-3 rounded-xl bg-[#F9FAFB] border border-[#F3F4F6] hover:border-[rgba(37,99,235,0.2)] hover:bg-[rgba(37,99,235,0.03)] transition-all duration-200"
            >
              <span className="text-xl mb-1.5">{icon}</span>
              <span className="font-heading text-[1.35rem] font-extrabold text-[#0A0A0A] leading-none">
                {value}
              </span>
              <span className="font-body text-[11px] text-[#9CA3AF] mt-0.5 leading-snug">{label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="p-5 rounded-2xl border border-[rgba(0,0,0,0.07)] bg-white"
      >
        <p className="font-heading text-[11px] font-bold tracking-widest uppercase text-[#9CA3AF] mb-4">
          Tech I Work With
        </p>
        <div className="flex flex-wrap gap-2">
          {TECH_STACK.map(({ name, color }, i) => (
            <motion.span
              key={name}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.3 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12px] font-medium font-body border border-[#E5E7EB] bg-[#F9FAFB] text-[#374151] hover:border-[rgba(37,99,235,0.3)] hover:bg-white transition-all duration-150 cursor-default"
            >
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: color }}
              />
              {name}
            </motion.span>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="p-5 rounded-2xl border border-[rgba(0,0,0,0.07)] bg-white"
      >
        <p className="font-heading text-[11px] font-bold tracking-widest uppercase text-[#9CA3AF] mb-4">
          Highlights
        </p>
        <div className="flex flex-col gap-3">
          {HIGHLIGHTS.map(({ icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: 12 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.45 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F9FAFB] transition-colors duration-150"
            >
              <span className="text-xl flex-shrink-0 mt-0.5">{icon}</span>
              <div>
                <p className="font-heading text-[13px] font-bold text-[#0A0A0A] mb-0.5">{title}</p>
                <p className="font-body text-[12px] text-[#9CA3AF] leading-snug">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="p-5 rounded-2xl bg-[#0A0A0A] relative overflow-hidden"
      >
        <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-[#2563EB] opacity-20 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-[#2563EB] opacity-10 blur-xl pointer-events-none" />
        <div className="relative z-10">
          <span className="flex items-center gap-1.5 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
            <span className="font-body text-[11px] font-medium text-[#22c55e]">Open to Work</span>
          </span>
          <p className="font-heading text-[15px] font-bold text-white mb-1.5 leading-snug">
            Let&apos;s build something great together
          </p>
          <p className="font-body text-[12px] text-[#9CA3AF] mb-4 leading-relaxed">
            Tertarik kolaborasi atau punya project menarik? Yuk ngobrol!
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-[12.5px] font-medium font-body hover:bg-[#1d4ed8] transition-colors duration-200"
          >
            Hubungi Saya
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </motion.div>

    </div>
  );
}

export default function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<ExpType | "all">("all");

  const headRef    = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-80px" });

  const filtered =
    activeTab === "all"
      ? EXPERIENCES
      : EXPERIENCES.filter((e) => e.type === activeTab);

  return (
    <section id="experience" className="py-24 section-container">

      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 16 }}
        animate={headInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-px bg-[#2563EB]" />
          <span className="font-body text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
            Experience
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <h2 className="font-heading text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-tight text-[#0A0A0A]">
            Journey &amp; Experience
          </h2>
          <p className="font-body text-[14px] text-[#9CA3AF] max-w-xs">
            Seminar, project, magang, dan kompetisi yang membentuk skill saya.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={[
                "px-3.5 py-1.5 rounded-xl text-[12.5px] font-medium font-body transition-all duration-150",
                activeTab === key
                  ? "bg-[#0A0A0A] text-white"
                  : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#0A0A0A]",
              ].join(" ")}
            >
              {label}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 items-start">

        <div>
          {filtered.length > 0 ? (
            filtered.map((exp, i) => (
              <TimelineCard key={`${exp.type}-${exp.title}`} exp={exp} index={i} />
            ))
          ) : (
            <p className="font-body text-[#C4C9D4] text-sm">Tidak ada data untuk kategori ini.</p>
          )}
        </div>

        <div className="lg:sticky lg:top-28">
          <RightPanel />
        </div>
      </div>
    </section>
  );
}
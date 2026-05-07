"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Project {
  id:        number;
  title:     string;
  desc:      string;
  long:      string;
  tech:      string[];
  github:    string;
  emoji:     string;
  accent:    string;
  accentBg:  string;
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    id:       1,
    title:    "Search Engine Tanaman Herbal",
    desc:     "Mesin pencari tanaman herbal dengan database bebas dan dashboard Flask",
    long:     "Mesin pencari tanaman herbal yang memungkinkan pengguna mencari informasi tanaman berdasarkan nama, manfaat, dan kandungan.",
    tech:     ["Python", "OpenCV", "Flask"],
    github:   "https://github.com/SkyDevelops/Search-Engine-Tanaman-Herbal.git",
    emoji:    "🌿",
    accent:   "#2563EB",
    accentBg: "rgba(37,99,235,0.07)",
    featured: true,
  },
  {
    id:      2,
    title:   "TAR News App",
    desc:    "Aplikasi berita mobile cross-platform dengan kategori & bookmark",
    long:    "Aplikasi mobile cross-platform yang menampilkan berita terkini dari berbagai kategori. Dilengkapi fitur bookmark, push notification, dan mode gelap. Data diambil dari REST API berita dan disimpan via Supabase.",
    tech:    ["Flutter", "Supabase", "REST API"],
    github:  "https://github.com/SkyDevelops/TAR-News-Cross-Platform.git",
    emoji:   "📰",
    accent:  "#7c3aed",
    accentBg:"rgba(124,58,237,0.07)",
  },
  {
    id:      3,
    title:   "Portfolio Website",
    desc:    "Website portfolio modern & responsif",
    long:    "Portfolio personal yang dibangun dengan Next.js App Router, animasi Framer Motion, dan desain sistem berbasis Tailwind CSS. Menampilkan skill, experience, project, dan certificate dalam satu halaman yang elegan.",
    tech:    ["Next.js", "TailwindCSS", "Framer Motion"],
    github:  "https://github.com/SkyDevelops/Portofolio.git",
    emoji:   "🌐",
    accent:  "#059669",
    accentBg:"rgba(5,150,105,0.07)",
  },
];

function Badge({ label }: { label: string }) {
  return (
    <span className="px-2 py-0.5 text-[11px] font-medium font-body bg-[#F3F4F6] border border-[#E5E7EB] text-[#6B7280] rounded-lg">
      {label}
    </span>
  );
}

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col rounded-3xl border border-[rgba(0,0,0,0.07)] bg-white overflow-hidden
                 hover:border-[rgba(0,0,0,0.13)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] transition-all duration-300"
    >
      {/* Thumbnail area */}
      <div
        className="relative h-48 flex items-center justify-center overflow-hidden"
        style={{ background: project.accentBg }}
      >
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `linear-gradient(${project.accent} 1px, transparent 1px), linear-gradient(90deg, ${project.accent} 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />
        <div
          className="absolute w-32 h-32 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"
          style={{ backgroundColor: project.accent }}
        />
        <span className="relative text-6xl select-none group-hover:scale-110 transition-transform duration-300">
          {project.emoji}
        </span>
        {project.featured && (
          <span
            className="absolute top-3 right-3 text-[10px] font-semibold font-body uppercase tracking-wider px-2 py-0.5 rounded-md text-white"
            style={{ backgroundColor: project.accent }}
          >
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-heading text-[16px] font-extrabold text-[#0A0A0A] mb-1">
          {project.title}
        </h3>
        <p className="font-body text-[12.5px] font-semibold mb-2" style={{ color: project.accent }}>
          {project.desc}
        </p>
        <p className="font-body text-[13px] text-[#6B7280] leading-relaxed mb-4 flex-1">
          {project.long}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => <Badge key={t} label={t} />)}
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[12.5px] font-medium font-body
                     border border-[rgba(0,0,0,0.1)] text-[#374151]
                     hover:border-transparent hover:text-white transition-all duration-200 self-start"
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.backgroundColor = project.accent;
            (e.currentTarget as HTMLAnchorElement).style.borderColor = project.accent;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "";
            (e.currentTarget as HTMLAnchorElement).style.borderColor = "";
            (e.currentTarget as HTMLAnchorElement).style.color = "";
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
          View Repository
        </a>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const headRef    = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-24 section-container">

      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 16 }}
        animate={headInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-px bg-[#2563EB]" />
          <span className="font-body text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
            Projects
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <h2 className="font-heading text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-tight text-[#0A0A0A]">
            Featured Projects
          </h2>
          <p className="font-body text-[14px] text-[#9CA3AF] max-w-xs">
            Proyek pilihan yang mencerminkan skill dan passion saya di bidang AI &amp; web.
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.map((project, i) => (
          <FeaturedCard key={project.id} project={project} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-10 flex justify-center"
      >
        <a
          href="https://github.com/SkyDevelops"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[rgba(0,0,0,0.1)]
                     text-[13px] font-medium font-body text-[#6B7280]
                     hover:border-[#2563EB] hover:text-[#2563EB] transition-all duration-200"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
          Lihat Semua Repository di GitHub
        </a>
      </motion.div>
    </section>
  );
}
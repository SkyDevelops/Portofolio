"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/* ─── Types ──────────────────────────────────────────────── */
type CertType = "sertifikat" | "pelatihan" | "workshop" | "achievement";

interface Certificate {
  id:       number;
  type:     CertType;
  title:    string;
  issuer:   string;
  date:     string;
  credId?:  string;
  skills:   string[];
  icon:     string;
  verified: boolean;
}

/* ─── Type config ────────────────────────────────────────── */
const CERT_CONFIG: Record<CertType, { label: string; color: string; bg: string }> = {
  sertifikat:  { label: "Sertifikat",  color: "#2563EB", bg: "rgba(37,99,235,0.08)"   },
  pelatihan:   { label: "Pelatihan",   color: "#7c3aed", bg: "rgba(124,58,237,0.08)"  },
  workshop:    { label: "Workshop",    color: "#d97706", bg: "rgba(217,119,6,0.08)"   },
  achievement: { label: "Achievement", color: "#dc2626", bg: "rgba(220,38,38,0.08)"   },
};

/* ─── Placeholder data ───────────────────────────────────── */
const CERTIFICATES: Certificate[] = [
  {
    id:       1,
    type:     "sertifikat",
    title:    "Machine Learning Specialization",
    issuer:   "Coursera – DeepLearning.AI",
    date:     "Des 2024",
    credId:   "ABCD-1234-EFGH",
    skills:   ["Python", "TensorFlow", "Neural Networks"],
    icon:     "🤖",
    verified: true,
  },
  {
    id:       2,
    type:     "sertifikat",
    title:    "React & Next.js – The Complete Guide",
    issuer:   "Udemy",
    date:     "Okt 2024",
    credId:   "UC-XXXX-YYYY",
    skills:   ["React", "Next.js", "TypeScript"],
    icon:     "⚛️",
    verified: true,
  },
  {
    id:       3,
    type:     "pelatihan",
    title:    "Bangkit Academy – Machine Learning Path",
    issuer:   "Google, Tokopedia, Gojek & Traveloka",
    date:     "Jun 2024",
    skills:   ["ML", "Python", "TensorFlow", "Cloud"],
    icon:     "🚀",
    verified: true,
  },
  {
    id:       4,
    type:     "pelatihan",
    title:    "Computer Vision dengan YOLO",
    issuer:   "DQLab / Dicoding",
    date:     "Agu 2024",
    skills:   ["YOLO", "OpenCV", "Python"],
    icon:     "👁️",
    verified: true,
  },
  {
    id:       5,
    type:     "workshop",
    title:    "Workshop Flutter Development",
    issuer:   "GDSC ITATS",
    date:     "Mar 2024",
    skills:   ["Flutter", "Dart", "Firebase"],
    icon:     "📱",
    verified: false,
  },
  {
    id:       6,
    type:     "workshop",
    title:    "Hackathon: Build with AI",
    issuer:   "Nama Event / Penyelenggara",
    date:     "Apr 2024",
    skills:   ["AI", "Teamwork", "Prototyping"],
    icon:     "💡",
    verified: false,
  },
  {
    id:       7,
    type:     "achievement",
    title:    "Finalis – Gemastik XVII Kategori Pemrograman",
    issuer:   "Kemdikbud – Tingkat Nasional",
    date:     "Nov 2024",
    skills:   ["Competitive", "Algoritma", "Problem Solving"],
    icon:     "🏆",
    verified: true,
  },
  {
    id:       8,
    type:     "achievement",
    title:    "Juara 2 – Lomba Aplikasi Mobile Tingkat Regional",
    issuer:   "Nama Penyelenggara",
    date:     "Sep 2024",
    skills:   ["Flutter", "UI/UX", "Presentasi"],
    icon:     "🥈",
    verified: true,
  },
];

/* ─── Filter tabs ────────────────────────────────────────── */
const TABS: { key: CertType | "all"; label: string }[] = [
  { key: "all",         label: "Semua" },
  { key: "sertifikat",  label: "Sertifikat" },
  { key: "pelatihan",   label: "Pelatihan" },
  { key: "workshop",    label: "Workshop" },
  { key: "achievement", label: "Achievement" },
];

/* ─── Single certificate card ────────────────────────────── */
function CertCard({ cert, index }: { cert: Certificate; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const cfg    = CERT_CONFIG[cert.type];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group relative p-5 rounded-2xl border border-[rgba(0,0,0,0.07)] bg-white
                 hover:border-[rgba(0,0,0,0.12)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.07)]
                 transition-all duration-200 flex flex-col gap-3"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        {/* Icon */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ backgroundColor: cfg.bg }}
        >
          {cert.icon}
        </div>

        {/* Badges right */}
        <div className="flex items-center gap-1.5 flex-wrap justify-end">
          <span
            className="text-[10px] font-semibold font-body uppercase tracking-wider px-2 py-0.5 rounded-md"
            style={{ color: cfg.color, backgroundColor: cfg.bg }}
          >
            {cfg.label}
          </span>
          {cert.verified && (
            <span className="flex items-center gap-1 text-[10px] font-medium font-body text-[#059669] bg-[rgba(5,150,105,0.08)] px-2 py-0.5 rounded-md">
              <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Verified
            </span>
          )}
        </div>
      </div>

      {/* Title & issuer */}
      <div>
        <h3 className="font-heading text-[14px] font-bold text-[#0A0A0A] mb-0.5 leading-snug">
          {cert.title}
        </h3>
        <p className="font-body text-[12px] text-[#6B7280] font-medium">{cert.issuer}</p>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5">
        {cert.skills.map((s) => (
          <span
            key={s}
            className="px-2 py-0.5 text-[10.5px] font-medium font-body bg-[#F9FAFB] border border-[#E5E7EB] text-[#6B7280] rounded-md"
          >
            {s}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-1 border-t border-[#F3F4F6]">
        <span className="font-body text-[11.5px] text-[#9CA3AF]">{cert.date}</span>
        {cert.credId && (
          <span className="font-body text-[10.5px] text-[#C4C9D4] truncate max-w-[120px]" title={cert.credId}>
            ID: {cert.credId}
          </span>
        )}
      </div>
    </motion.div>
  );
}

/* ─── Stats bar ──────────────────────────────────────────── */
function CertStats({ data }: { data: Certificate[] }) {
  const counts = TABS.slice(1).map(({ key, label }) => ({
    label,
    count: data.filter((c) => c.type === key).length,
    color: CERT_CONFIG[key as CertType].color,
    bg:    CERT_CONFIG[key as CertType].bg,
  }));

  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {counts.map(({ label, count, color, bg }) => (
        <div
          key={label}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[rgba(0,0,0,0.06)]"
          style={{ backgroundColor: bg }}
        >
          <span className="font-heading text-[15px] font-extrabold" style={{ color }}>{count}</span>
          <span className="font-body text-[12px] text-[#6B7280]">{label}</span>
        </div>
      ))}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[rgba(37,99,235,0.15)] bg-[rgba(37,99,235,0.04)]">
        <span className="font-heading text-[15px] font-extrabold text-[#2563EB]">{data.length}</span>
        <span className="font-body text-[12px] text-[#6B7280]">Total</span>
      </div>
    </div>
  );
}

/* ─── Main CertificateSection ────────────────────────────── */
export default function CertificateSection() {
  const [activeTab, setActiveTab] = useState<CertType | "all">("all");

  const headRef    = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-80px" });

  const filtered =
    activeTab === "all"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.type === activeTab);

  return (
    <section id="certificates" className="py-24 section-container">

      {/* Header */}
      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 16 }}
        animate={headInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-px bg-[#2563EB]" />
          <span className="font-body text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
            Certificates
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <h2 className="font-heading text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-tight text-[#0A0A0A]">
            Certificates & Achievements
          </h2>
          <p className="font-body text-[14px] text-[#9CA3AF] max-w-xs">
            Sertifikat, pelatihan, workshop, dan pencapaian yang telah saya raih.
          </p>
        </div>

        {/* Stats */}
        <CertStats data={CERTIFICATES} />

        {/* Filter tabs */}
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

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.length > 0 ? (
          filtered.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} index={i} />
          ))
        ) : (
          <p className="font-body text-[#C4C9D4] text-sm col-span-full">
            Tidak ada data untuk kategori ini.
          </p>
        )}
      </div>

      {/* Bottom note */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="font-body text-[11.5px] text-[#C4C9D4] mt-10 text-center"
      >
        * Data sertifikat bersifat placeholder. Ganti dengan data asli beserta credential ID resmi.
      </motion.p>
    </section>
  );
}
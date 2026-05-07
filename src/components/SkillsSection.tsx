"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/* ─── Skills data ────────────────────────────────────────── */
const SKILLS = [
  {
    name: "Python",
    icon: "🐍",
    tags: ["AI/ML", "Scripting", "YOLO"],
    pct: 90,
  },
  {
    name: "HTML / CSS",
    icon: "🎨",
    tags: ["Tailwind", "Flexbox", "Animations"],
    pct: 85,
  },
  {
    name: "PHP / Laravel",
    icon: "🐘",
    tags: ["REST API", "Blade", "Eloquent"],
    pct: 88,
  },
  {
    name: "Java / JavaScript",
    icon: "☕",
    tags: ["OOP", "React", "Next.js"],
    pct: 80,
  },
  {
    name: "Flutter",
    icon: "📱",
    tags: ["Dart", "Mobile", "Cross-platform"],
    pct: 75,
  },
  {
    name: "C++",
    icon: "⚙️",
    tags: ["DSA", "Competitive", "Embedded"],
    pct: 70,
  },
];

/* ─── Single skill row ───────────────────────────────────── */
function SkillBar({
  name,
  icon,
  tags,
  pct,
  index,
}: {
  name: string;
  icon: string;
  tags: string[];
  pct: number;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const inView = useInView(ref, {
    once: true,
    margin: "-60px",
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.45,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group"
    >
      {/* Top row */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2.5">
          <span className="text-lg leading-none">{icon}</span>

          <span className="font-heading text-[14px] font-bold text-[#0A0A0A]">
            {name}
          </span>

          <div className="hidden sm:flex gap-1.5">
            {tags.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 text-[10px] font-medium font-body
                           bg-[#F3F4F6] text-[#6B7280] rounded-md"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Progress track */}
      <div className="relative h-2 w-full bg-[#F3F4F6] rounded-full overflow-hidden">
        
        {/* Main progress */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background:
              "linear-gradient(90deg, #2563EB 0%, #60A5FA 100%)",
          }}
          initial={{ width: "0%" }}
          animate={inView ? { width: `${pct}%` } : { width: "0%" }}
          transition={{
            duration: 0.9,
            delay: index * 0.07 + 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        {/* Gloss overlay */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.25) 0%, transparent 100%)",
          }}
          initial={{ width: "0%" }}
          animate={inView ? { width: `${pct}%` } : { width: "0%" }}
          transition={{
            duration: 0.9,
            delay: index * 0.07 + 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </div>
    </motion.div>
  );
}

/* ─── Main SkillsSection ─────────────────────────────────── */
export default function SkillsSection() {
  const headRef = useRef<HTMLDivElement>(null);

  const headInView = useInView(headRef, {
    once: true,
    margin: "-80px",
  });

  return (
    <section id="skills" className="py-24 section-container">
      
      {/* ── Section label ── */}
      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 16 }}
        animate={headInView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-px bg-[#2563EB]" />

          <span className="font-body text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
            Skills
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <h2 className="font-heading text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-tight text-[#0A0A0A]">
            Tools & Technologies
          </h2>

          <p className="font-body text-[14px] text-[#9CA3AF] max-w-xs">
            Tech stack yang saya gunakan sehari-hari untuk membangun produk digital.
          </p>
        </div>
      </motion.div>

      {/* ── Skills grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-7">
        {SKILLS.map((skill, i) => (
          <SkillBar key={skill.name} {...skill} index={i} />
        ))}
      </div>

      {/* ── Bottom note ── */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="font-body text-[12px] text-[#C4C9D4] mt-10 text-center"
      >
        * Persentase mencerminkan tingkat keaktifan penggunaan, bukan sertifikasi formal.
      </motion.p>
    </section>
  );
}
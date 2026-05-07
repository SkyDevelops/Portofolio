"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface FormState {
  name:    string;
  email:   string;
  message: string;
}

type SubmitStatus = "idle" | "loading" | "success" | "error";

const SOCIALS = [
  {
    label: "GitHub",
    href:  "https://github.com/SkyDevelops",
    color: "#24292e",
    bg:    "rgba(36,41,46,0.08)",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href:  "https://www.linkedin.com/in/tegar-mi-250969408",
    color: "#0A66C2",
    bg:    "rgba(10,102,194,0.08)",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href:  "https://www.instagram.com/tegar.iz?igsh=NjNpMG03c3F6YXBj&utm_source=qr",
    color: "#E1306C",
    bg:    "rgba(225,48,108,0.08)",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href:  "https://wa.me/6281216920386?text=Halo%20Tegar%2C%20saya%20tertarik%20untuk%20berkolaborasi!",
    color: "#25D366",
    bg:    "rgba(37,211,102,0.08)",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href:  "https://facebook.com/yourusername",
    color: "#1877F2",
    bg:    "rgba(24,119,242,0.08)",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href:  "https://www.tiktok.com/@makansateenaklo",
    color: "#000000",
    bg:    "rgba(0,0,0,0.06)",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z" />
      </svg>
    ),
  },
];

function ContactForm() {
  const [form, setForm]       = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus]   = useState<SubmitStatus>("idle");
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1500));
    try {
      console.log("📧 Form submitted:", form);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inputBase =
    "w-full font-body text-[14px] text-[#0A0A0A] bg-white rounded-xl px-4 py-3 " +
    "border transition-all duration-200 outline-none placeholder:text-[#C4C9D4] " +
    "disabled:opacity-50 disabled:cursor-not-allowed";

  const inputStyle = (field: string) =>
    inputBase +
    (focused === field
      ? " border-[#2563EB] shadow-[0_0_0_3px_rgba(37,99,235,0.12)]"
      : " border-[rgba(0,0,0,0.1)] hover:border-[rgba(0,0,0,0.18)]");

  const isLoading = status === "loading";

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label className="font-body text-[12px] font-semibold text-[#374151] tracking-wide">
          Nama Lengkap
        </label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          onFocus={() => setFocused("name")}
          onBlur={() => setFocused(null)}
          placeholder="John Doe"
          disabled={isLoading}
          className={inputStyle("name")}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="font-body text-[12px] font-semibold text-[#374151] tracking-wide">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          onFocus={() => setFocused("email")}
          onBlur={() => setFocused(null)}
          placeholder="john@email.com"
          disabled={isLoading}
          className={inputStyle("email")}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="font-body text-[12px] font-semibold text-[#374151] tracking-wide">
          Pesan
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          onFocus={() => setFocused("message")}
          onBlur={() => setFocused(null)}
          placeholder="Hei Tegar, saya ingin ngobrol soal..."
          rows={5}
          disabled={isLoading}
          className={inputStyle("message") + " resize-none leading-relaxed"}
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={isLoading || !form.name || !form.email || !form.message}
        className="relative w-full py-3 rounded-xl font-body text-[13.5px] font-semibold
                   bg-[#2563EB] text-white transition-all duration-200
                   hover:bg-[#1d4ed8] hover:shadow-[0_6px_20px_rgba(37,99,235,0.35)]
                   active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed
                   disabled:hover:shadow-none flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
              <path d="M12 2a10 10 0 0110 10" stroke="white" strokeWidth="3" strokeLinecap="round" />
            </svg>
            Mengirim...
          </>
        ) : (
          <>
            Kirim Pesan
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </>
        )}
      </button>

      {status === "success" && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[rgba(5,150,105,0.07)] border border-[rgba(5,150,105,0.2)]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="font-body text-[13px] text-[#059669] font-medium">
            Pesan berhasil dikirim! Saya akan membalas segera. 🎉
          </p>
        </motion.div>
      )}

      {status === "error" && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[rgba(220,38,38,0.07)] border border-[rgba(220,38,38,0.2)]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#dc2626" strokeWidth="2" />
            <path d="M12 8v4M12 16h.01" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <p className="font-body text-[13px] text-[#dc2626] font-medium">
            Gagal mengirim. Coba lagi atau hubungi via WhatsApp.
          </p>
        </motion.div>
      )}
    </div>
  );
}

function SocialPanel() {
  return (
    <div className="flex flex-col gap-5">

      <div className="p-5 rounded-2xl bg-[#0A0A0A] relative overflow-hidden">
        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-[#2563EB] opacity-15 blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-1.5 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
            <span className="font-body text-[11px] text-[#22c55e] font-medium">Available now</span>
          </div>
          <h3 className="font-heading text-[16px] font-bold text-white mb-2 leading-snug">
            Mari berkolaborasi! 🚀
          </h3>
          <p className="font-body text-[12.5px] text-[#9CA3AF] leading-relaxed">
            Terbuka untuk project freelance, internship, atau diskusi teknologi menarik.
            Response time biasanya dalam 24 jam.
          </p>
        </div>
      </div>

      {/* Direct contact shortcuts */}
      <div className="p-5 rounded-2xl border border-[rgba(0,0,0,0.07)] bg-white">
        <p className="font-heading text-[11px] font-bold tracking-widest uppercase text-[#9CA3AF] mb-4">
          Kontak Langsung
        </p>
        <div className="flex flex-col gap-2">
          <a
            href="mailto:tegarmi839@gmail.com"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#F9FAFB] transition-colors duration-150 group"
          >
            <div className="w-8 h-8 rounded-lg bg-[rgba(37,99,235,0.08)] flex items-center justify-center flex-shrink-0">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 7l10 7 10-7" />
              </svg>
            </div>
            <div>
              <p className="font-body text-[12px] font-semibold text-[#0A0A0A] group-hover:text-[#2563EB] transition-colors duration-150">
                Email
              </p>
              <p className="font-body text-[11px] text-[#9CA3AF]">tegarmi839@gmail.com</p>
            </div>
          </a>

          <a
            href="https://wa.me/6281216920386"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#F9FAFB] transition-colors duration-150 group"
          >
            <div className="w-8 h-8 rounded-lg bg-[rgba(37,211,102,0.08)] flex items-center justify-center flex-shrink-0">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#25D366">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <div>
              <p className="font-body text-[12px] font-semibold text-[#0A0A0A] group-hover:text-[#25D366] transition-colors duration-150">
                WhatsApp
              </p>
              <p className="font-body text-[11px] text-[#9CA3AF]">+62 812-3092-0386</p>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/tegar-mi-250969408"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#F9FAFB] transition-colors duration-150 group"
          >
            <div className="w-8 h-8 rounded-lg bg-[rgba(10,102,194,0.08)] flex items-center justify-center flex-shrink-0">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#0A66C2">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </div>
            <div>
              <p className="font-body text-[12px] font-semibold text-[#0A0A0A] group-hover:text-[#0A66C2] transition-colors duration-150">
                LinkedIn
              </p>
              <p className="font-body text-[11px] text-[#9CA3AF]">tegar-mi-250969408</p>
            </div>
          </a>
        </div>
      </div>

      {/* Social grid */}
      <div className="p-5 rounded-2xl border border-[rgba(0,0,0,0.07)] bg-white">
        <p className="font-heading text-[11px] font-bold tracking-widest uppercase text-[#9CA3AF] mb-4">
          Social Media
        </p>
        <div className="grid grid-cols-3 gap-2.5">
          {SOCIALS.map(({ label, href, color, bg, icon }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              whileHover={{ y: -2 }}
              className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-[rgba(0,0,0,0.06)]
                         hover:border-transparent transition-all duration-200 cursor-pointer group"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = bg;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "";
              }}
            >
              <span
                className="transition-colors duration-200"
                style={{ color: "#6B7280" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLSpanElement).style.color = color; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLSpanElement).style.color = "#6B7280"; }}
              >
                {icon}
              </span>
              <span className="font-body text-[10px] text-[#9CA3AF] group-hover:text-[#374151] transition-colors duration-200">
                {label}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ContactSection() {
  const headRef    = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-80px" });
  const formRef    = useRef<HTMLDivElement>(null);
  const formInView = useInView(formRef, { once: true, margin: "-60px" });

  return (
    <section id="contact" className="py-24 section-container">

      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 16 }}
        animate={headInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-px bg-[#2563EB]" />
          <span className="font-body text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
            Contact
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <h2 className="font-heading text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-tight text-[#0A0A0A]">
            Get In Touch
          </h2>
          <p className="font-body text-[14px] text-[#9CA3AF] max-w-xs">
            Punya ide, project, atau sekadar ingin ngobrol tentang teknologi? Let&apos;s connect!
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 items-start">

        <motion.div
          ref={formRef}
          initial={{ opacity: 0, x: -20 }}
          animate={formInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="p-6 sm:p-8 rounded-3xl border border-[rgba(0,0,0,0.07)] bg-white
                     shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-[rgba(37,99,235,0.08)] flex items-center justify-center">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
              </svg>
            </div>
            <div>
              <h3 className="font-heading text-[15px] font-bold text-[#0A0A0A]">Kirim Pesan</h3>
              <p className="font-body text-[12px] text-[#9CA3AF]">Saya akan balas dalam 24 jam</p>
            </div>
          </div>
          <ContactForm />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={formInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:sticky lg:top-28"
        >
          <SocialPanel />
        </motion.div>
      </div>
    </section>
  );
}
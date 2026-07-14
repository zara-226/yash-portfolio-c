"use client";
import { Linkedin, Instagram, ArrowUp } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer
      className="relative overflow-hidden border-t"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
    >
      {/* Glow */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px]"
        style={{
          background:
            "linear-gradient(90deg, transparent, #E6242940, transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 py-10 md:px-12">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-full"
              style={{
                background:
                  "linear-gradient(135deg, rgba(230,36,41,0.2), rgba(255,182,39,0.2))",
                border: "1px solid rgba(230,36,41,0.3)",
              }}
            >
              <span className="text-sm font-bold text-[#E62429]">YP</span>
            </div>
            <div>
              <p className="text-sm font-bold text-white">Yash Panchal</p>
              <p className="text-xs text-white/30">Full Stack Developer</p>
            </div>
          </div>

          {/* Social */}
          <div className="flex gap-3">
            {[
              {
                icon: Linkedin,
                href: personalInfo.linkedin,
                label: "LinkedIn",
              },
              {
                icon: Instagram,
                href: personalInfo.instagram,
                label: "Instagram",
              },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all hover:border-[#E62429]/40 hover:text-[#E62429] hover:shadow-[0_0_10px_rgba(230,36,41,0.2)]"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                <Icon size={17} />
              </a>
            ))}
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-white/40 transition-all hover:border-[#E62429]/40 hover:text-[#E62429]"
          >
            <ArrowUp size={14} />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}

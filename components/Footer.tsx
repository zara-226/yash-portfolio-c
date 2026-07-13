"use client";
import { motion } from "framer-motion";
import { Linkedin, Instagram, Heart, ArrowUp } from "lucide-react";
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
            "linear-gradient(90deg, transparent, #00E5FF40, transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <div className="mb-8 flex flex-col items-center gap-6 md:flex-row md:justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-full"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0,229,255,0.2), rgba(123,97,255,0.2))",
                border: "1px solid rgba(0,229,255,0.3)",
              }}
            >
              <span className="text-sm font-bold text-[#00E5FF]">YP</span>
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all hover:border-[#00E5FF]/40 hover:text-[#00E5FF] hover:shadow-[0_0_10px_rgba(0,229,255,0.2)]"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                <Icon size={17} />
              </a>
            ))}
          </div>

          {/* Back to top */}
          {/* <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-white/40 transition-all hover:border-[#00E5FF]/40 hover:text-[#00E5FF]"
            whileHover={{ y: -2 }}
          >
            <ArrowUp size={14} />
            Back to top
          </motion.button> */}
        </div>

        {/* Divider */}
        {/* <div className="mb-6 h-px w-full" style={{ background: 'rgba(255,255,255,0.05)' }} /> */}

        {/* Bottom */}
        {/* <div className="flex flex-col items-center justify-between gap-4 text-xs text-white/25 md:flex-row">
          <p>
            Built with{' '}
            <Heart size={10} className="inline text-[#FF3D57]" style={{ verticalAlign: 'middle' }} />
            {' '}by Yash Panchal · {new Date().getFullYear()}
          </p>
          <p>Next.js · TypeScript · Tailwind CSS · Framer Motion</p>
          <p className="text-[#00E5FF]/40">Dungarpur, Rajasthan, India</p>
        </div> */}
      </div>
    </footer>
  );
}

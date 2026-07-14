"use client";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  MessageCircle,
  ExternalLink,
  Send,
  Zap,
} from "lucide-react";
import { personalInfo } from "@/lib/data";

const CONTACT_CARDS = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: "#E62429",
    desc: "Fastest response",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: personalInfo.phone,
    href: `https://wa.me/${personalInfo.whatsapp}`,
    color: "#25D366",
    desc: "Direct chat",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/yash10110",
    href: personalInfo.linkedin,
    color: "#2A6FE6",
    desc: "Professional network",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@i_yashpanchal.226",
    href: personalInfo.instagram,
    color: "#FFB627",
    desc: "Creative side",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background glows */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(230,36,41,0.08) 0%, transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2"
        style={{
          width: 500,
          height: 300,
          background:
            "radial-gradient(ellipse at center, rgba(42,111,230,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Web pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Cg fill='none' stroke='%23E62429' stroke-width='0.5'%3E%3Cpath d='M100 0 L100 200 M0 100 L200 100 M0 0 L200 200 M200 0 L0 200 M50 0 L150 200 M150 0 L50 200 M0 50 L200 150 M0 150 L200 50'/%3E%3Ccircle cx='100' cy='100' r='40'/%3E%3Ccircle cx='100' cy='100' r='70'/%3E%3Ccircle cx='100' cy='100' r='100'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-12">
        {/* Header with arc reactor accent */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Arc reactor icon */}
          <motion.div
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(230,36,41,0.15) 0%, rgba(255,182,39,0.05) 70%, transparent 100%)",
              border: "2px solid rgba(230,36,41,0.3)",
              boxShadow:
                "0 0 30px rgba(230,36,41,0.2), inset 0 0 20px rgba(230,36,41,0.1)",
            }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full"
              style={{
                background: "linear-gradient(135deg, #E62429, #FFB627)",
                boxShadow: "0 0 15px rgba(230,36,41,0.5)",
              }}
            >
              <Zap size={14} className="text-white" />
            </div>
          </motion.div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#E62429]/60">
            Get in touch
          </p>
          <h2 className="section-title text-white">
            Contact <span style={{ color: "#E62429" }}>Me</span>
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-[#E62429]/50 to-transparent" />
          <p className="mx-auto mt-6 max-w-lg text-base text-white/40">
            Open to full-time roles, freelance projects, and collaborations.
            Typically respond within 24 hours.
          </p>
        </motion.div>

        {/* Contact cards grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {CONTACT_CARDS.map((card, i) => {
            const Icon = card.icon;
            const Inner = (
              <motion.div
                className="card-hover group relative flex items-center gap-5 overflow-hidden rounded-2xl p-6"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                {/* HUD corner accents */}
                <div
                  className="absolute top-0 left-0 h-3 w-3 border-l border-t opacity-0 transition-opacity group-hover:opacity-60"
                  style={{ borderColor: card.color }}
                />
                <div
                  className="absolute bottom-0 right-0 h-3 w-3 border-r border-b opacity-0 transition-opacity group-hover:opacity-60"
                  style={{ borderColor: card.color }}
                />

                {/* Icon */}
                <div
                  className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-105"
                  style={{
                    background: `${card.color}12`,
                    border: `1px solid ${card.color}25`,
                    boxShadow: `0 0 20px ${card.color}08`,
                  }}
                >
                  <Icon
                    size={22}
                    style={{
                      color: card.color,
                      filter: `drop-shadow(0 0 6px ${card.color}80)`,
                    }}
                  />
                </div>

                {/* Text */}
                <div className="min-w-0 flex-1">
                  <div className="mb-0.5 flex items-center gap-2">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-white/30">
                      {card.label}
                    </p>
                    <span className="text-[10px] text-white/20">·</span>
                    <p className="text-[10px] text-white/25">{card.desc}</p>
                  </div>
                  <p className="truncate text-sm font-semibold text-white/75 transition-colors group-hover:text-white">
                    {card.value}
                  </p>
                </div>

                {/* Arrow */}
                {card.href && (
                  <ExternalLink
                    size={14}
                    className="flex-shrink-0 opacity-0 transition-opacity group-hover:opacity-60"
                    style={{ color: card.color }}
                  />
                )}

                {/* Bottom glow */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 transition-opacity group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${card.color}60, transparent)`,
                  }}
                />
              </motion.div>
            );

            return card.href ? (
              <a
                key={card.label}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="block"
              >
                {Inner}
              </a>
            ) : (
              <div key={card.label}>{Inner}</div>
            );
          })}
        </div>

        {/* CTA banner */}
      </div>
    </section>
  );
}

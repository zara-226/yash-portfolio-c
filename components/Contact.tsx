'use client';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Instagram, MessageCircle, ExternalLink } from 'lucide-react';
import { personalInfo } from '@/lib/data';

const CONTACT_CARDS = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: '#00E5FF',
    desc: 'Fastest response',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: personalInfo.phone,
    href: `https://wa.me/${personalInfo.whatsapp}`,
    color: '#25D366',
    desc: 'Direct chat',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/yash10110',
    href: personalInfo.linkedin,
    color: '#0A66C2',
    desc: 'Professional network',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@i_yashpanchal.226',
    href: personalInfo.instagram,
    color: '#E1306C',
    desc: 'Creative side',
  },
  // {
  //   icon: MapPin,
  //   label: 'Location',
  //   value: 'Dungarpur, Rajasthan, India',
  //   href: undefined,
  //   color: '#7B61FF',
  //   desc: 'IST · UTC+5:30',
  // },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(0,229,255,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#00E5FF]/60">
            Get in touch
          </p>
          <h2 className="section-title text-white">
            Contact <span style={{ color: '#00E5FF' }}>Me</span>
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-[#00E5FF]/50 to-transparent" />
          <p className="mx-auto mt-6 max-w-lg text-base text-white/40">
            Open to full-time roles, freelance projects, and collaborations.
            Typically respond within 24 hours.
          </p>
        </motion.div>

        {/* Contact cards grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {CONTACT_CARDS.map((card, i) => {
            const Icon = card.icon;
            const Inner = (
              <motion.div
                className="card-hover group relative flex items-center gap-5 overflow-hidden rounded-2xl p-6"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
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
                target={card.href.startsWith('http') ? '_blank' : undefined}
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


      </div>
    </section>
  );
}

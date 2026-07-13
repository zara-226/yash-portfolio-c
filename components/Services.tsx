'use client';
import { motion } from 'framer-motion';
import { Smartphone, Server, Shield, Flame, CreditCard, Cloud } from 'lucide-react';
import { services } from '@/lib/data';

const ICON_MAP: Record<string, React.ElementType> = {
  Smartphone,
  Server,
  Shield,
  Flame,
  CreditCard,
  Cloud,
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 30% 50%, rgba(123,97,255,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#00E5FF]/60">
            What I offer
          </p>
          <h2 className="section-title text-white">
            My <span style={{ color: '#00E5FF' }}>Services</span>
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-[#00E5FF]/50 to-transparent" />
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = ICON_MAP[service.icon] || Server;
            return (
              <motion.div
                key={service.title}
                className="card-hover group relative overflow-hidden rounded-2xl bg-card-glass p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                {/* BG gradient */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at top left, ${service.color}08 0%, transparent 60%)`,
                  }}
                />

                {/* Icon */}
                <div
                  className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl"
                  style={{
                    background: `${service.color}10`,
                    border: `1px solid ${service.color}25`,
                    boxShadow: `0 0 20px ${service.color}10`,
                  }}
                >
                  <Icon
                    size={24}
                    style={{
                      color: service.color,
                      filter: `drop-shadow(0 0 6px ${service.color}80)`,
                    }}
                  />
                </div>

                <h3 className="mb-3 text-lg font-bold text-white">{service.title}</h3>
                <p className="text-sm leading-relaxed text-white/50">{service.description}</p>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${service.color}60, transparent)`,
                  }}
                />

                {/* Number */}
                <div
                  className="absolute right-6 top-6 text-5xl font-black opacity-5"
                  style={{ color: service.color }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

'use client';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Linkedin } from 'lucide-react';
import { personalInfo } from '@/lib/data';

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 80% 50%, rgba(123,97,255,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-12">
        {/* Section header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#00E5FF]/60">
            Get to know me
          </p>
          <h2 className="section-title text-white">
            About <span style={{ color: '#00E5FF' }}>Me</span>
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-[#00E5FF]/50 to-transparent" />
        </motion.div>

        <div className="grid gap-12 md:grid-cols-[1fr_320px] md:gap-16 items-start">
          {/* Left: text */}
          <div>
            <motion.p
              className="mb-6 text-lg leading-relaxed text-white/60"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              {personalInfo.bio}
            </motion.p>

            <motion.p
              className="mb-8 text-base leading-relaxed text-white/50"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              I thrive in fast-paced environments, have a strong foundation in system design,
              and love optimizing application performance. My goal is to build products that
              genuinely help people — from startup MVPs to enterprise-grade platforms.
            </motion.p>

            {/* Contact info */}
            <motion.div
              className="mb-8 flex flex-col gap-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              {[
                { icon: MapPin, label: personalInfo.location },
                { icon: Mail, label: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: Phone, label: personalInfo.phone, href: `tel:${personalInfo.phone}` },
              ].map(({ icon: Icon, label, href }) => (
                <div key={label} className="flex items-center gap-3 text-sm text-white/50">
                  <div
                    className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full"
                    style={{
                      background: 'rgba(0,229,255,0.08)',
                      border: '1px solid rgba(0,229,255,0.15)',
                    }}
                  >
                    <Icon size={14} className="text-[#00E5FF]" />
                  </div>
                  {href ? (
                    <a href={href} className="hover:text-[#00E5FF] transition-colors">
                      {label}
                    </a>
                  ) : (
                    <span>{label}</span>
                  )}
                </div>
              ))}
            </motion.div>

            {/* Social */}
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-white/50 transition-all hover:border-[#00E5FF]/40 hover:text-[#00E5FF]"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
            </motion.div>
          </div>

          {/* Right: experience highlight */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {/* Single stat */}
            <div
              className="rounded-2xl p-8 text-center"
              style={{
                background: 'rgba(0,229,255,0.05)',
                border: '1px solid rgba(0,229,255,0.12)',
                boxShadow: '0 0 40px rgba(0,229,255,0.05)',
              }}
            >
              <div
                className="mb-2 text-6xl font-black"
                style={{ color: '#00E5FF', textShadow: '0 0 30px rgba(0,229,255,0.5)' }}
              >
                2.5+
              </div>
              <div className="text-sm font-medium uppercase tracking-widest text-white/40">
                Years of Experience
              </div>
            </div>

            {/* Quick info cards */}
            {[
              // { label: 'Current Role', value: 'Full Stack Developer @ Percipience Labs' },
              { label: 'Specialization', value: 'Node.js · React Native · Microservices' },
              { label: 'Location', value: 'Dungarpur, Rajasthan, India' },
              { label: 'Status', value: 'Open to opportunities' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="rounded-xl p-4"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.08 }}
              >
                <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/30">
                  {item.label}
                </p>
                <p className="text-sm font-medium text-white/70">{item.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

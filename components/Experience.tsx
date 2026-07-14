'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, ChevronDown } from 'lucide-react';
import { experiences } from '@/lib/data';

export default function Experience() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 20% 50%, rgba(230,36,41,0.04) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#E62429]/60">
            Career path
          </p>
          <h2 className="section-title text-white">
            Work <span style={{ color: '#E62429' }}>Experience</span>
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-[#E62429]/50 to-transparent" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-8 top-0 bottom-0 w-px md:left-1/2 md:-translate-x-px"
            style={{ background: 'linear-gradient(to bottom, #E6242930, #FFB62730, transparent)' }}
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              className={`relative mb-12 flex gap-8 md:gap-0 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              {/* Timeline dot */}
              <div className="absolute left-8 top-6 z-10 -translate-x-1/2 md:left-1/2">
                <div
                  className="h-4 w-4 rounded-full"
                  style={{
                    background: exp.color,
                    boxShadow: `0 0 12px ${exp.color}, 0 0 24px ${exp.color}60`,
                    border: '2px solid rgba(10,10,18,0.8)',
                  }}
                />
              </div>

              {/* Card */}
              <div
                className={`ml-16 w-full md:ml-0 md:w-[calc(50%-2rem)] ${
                  i % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                }`}
              >
                <div
                  className="card-hover cursor-pointer rounded-2xl p-6 bg-card-glass"
                  onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="text-base font-bold text-white">{exp.role}</h3>
                      <p className="font-semibold text-sm" style={{ color: exp.color }}>
                        {exp.company}
                      </p>
                    </div>
                    <ChevronDown
                      size={16}
                      className="flex-shrink-0 text-white/30 transition-transform"
                      style={{
                        transform: expandedId === exp.id ? 'rotate(180deg)' : undefined,
                      }}
                    />
                  </div>

                  {/* Meta */}
                  <div className="mb-3 flex flex-wrap gap-3 text-xs text-white/40">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} /> {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={11} /> {exp.location}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide"
                      style={{
                        color: exp.color,
                        background: `${exp.color}15`,
                        border: `1px solid ${exp.color}30`,
                      }}
                    >
                      {exp.type}
                    </span>
                  </div>

                  <p className="text-sm text-white/50 leading-relaxed">{exp.description}</p>

                  {/* Expandable highlights */}
                  {expandedId === exp.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4"
                    >
                      <ul className="mb-4 space-y-2">
                        {exp.highlights.map((h, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-white/50">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                              style={{ background: exp.color }}
                            />
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full px-2.5 py-0.5 text-[10px] font-medium"
                            style={{
                              color: exp.color,
                              background: `${exp.color}10`,
                              border: `1px solid ${exp.color}25`,
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Education */}
          <motion.div
            className="relative ml-16 md:ml-0 md:w-[calc(50%-2rem)] md:pr-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Dot */}
            <div className="absolute left-8 top-6 z-10 -translate-x-[200%] md:left-1/2">
              <div
                className="h-4 w-4 rounded-full"
                style={{
                  background: '#FFB627',
                  boxShadow: '0 0 12px #FFB627, 0 0 24px rgba(255,182,39,0.6)',
                  border: '2px solid rgba(10,10,18,0.8)',
                }}
              />
            </div>
            <div className="bg-card-glass rounded-2xl p-6">
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFB627]/60">
                Education
              </p>
              <h3 className="font-bold text-white text-base">B.Tech — Computer Engineering</h3>
              <p className="text-sm text-[#FFB627] font-medium">Aravali Institute of Technical Studies</p>
              <p className="mt-2 text-xs text-white/40">RTU Kota · Udaipur · 2020–2024</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

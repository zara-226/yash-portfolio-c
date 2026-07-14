'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { skills } from '@/lib/data';
import {
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiSocketdotio,
  SiRabbitmq,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiFirebase,
  SiDocker,
  SiJenkins,
  SiGit,
  SiPostman,
  SiAndroidstudio,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { VscCode } from 'react-icons/vsc';

const ICON_MAP: Record<string, React.ElementType> = {
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiSocketdotio,
  SiRabbitmq,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiFirebase,
  SiDocker,
  FaAws,
  SiJenkins,
  SiGit,
  SiPostman,
  VscCode,
  SiAndroidstudio,
};

const ROWS = [skills, [...skills].reverse()];

function MarqueeRow({ items, direction, duration }: { items: typeof skills; direction: 1 | -1; duration: number }) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="relative flex overflow-hidden"
      style={{
        maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        className="flex flex-shrink-0 gap-4 pr-4"
        animate={paused ? undefined : { x: direction === 1 ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        style={{ willChange: 'transform' }}
      >
        {[...items, ...items].map((skill, i) => {
          const Icon = ICON_MAP[skill.icon];
          return (
            <div
              key={i}
              className="group flex flex-shrink-0 items-center gap-3 rounded-2xl px-5 py-4"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${skill.color}15`;
                e.currentTarget.style.borderColor = `${skill.color}50`;
                e.currentTarget.style.boxShadow = `0 0 20px ${skill.color}20`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Icon
                size={28}
                style={{
                  color: skill.color,
                  filter: `drop-shadow(0 0 6px ${skill.color}66)`,
                }}
              />
              <span className="whitespace-nowrap text-sm font-medium text-white/70">
                {skill.name}
              </span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 40% at 50% 100%, rgba(230,36,41,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-0 md:px-12">
        {/* Header */}
        <motion.div
          className="mb-14 px-6 text-center md:px-0"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#E62429]/60">
            Technical expertise
          </p>
          <h2 className="section-title text-white">
            My <span style={{ color: '#E62429' }}>Skills</span>
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-[#E62429]/50 to-transparent" />
        </motion.div>

        {/* Carousel rows */}
        <div className="flex flex-col gap-4">
          <MarqueeRow items={ROWS[0]} direction={1} duration={35} />
          <MarqueeRow items={ROWS[1]} direction={-1} duration={42} />
        </div>
      </div>
    </section>
  );
}

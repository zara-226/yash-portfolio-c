'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Clock, User, Zap } from 'lucide-react';
import { projects } from '@/lib/data';
import Image from 'next/image';

type Project = typeof projects[number];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0" style={{ background: 'rgba(10,10,18,0.9)', backdropFilter: 'blur(20px)' }} />

        <motion.div
          className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-card-glass"
          style={{ border: `1px solid ${project.color}30` }}
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header image */}
          <div className="relative h-52 overflow-hidden rounded-t-3xl">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              style={{ filter: 'brightness(0.4)' }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to bottom right, ${project.color}30, transparent)`,
              }}
            />
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white/70 backdrop-blur transition-colors hover:bg-black/80 hover:text-white"
            >
              <X size={18} />
            </button>
            {/* Status */}
            <div className="absolute left-6 bottom-4">
              <span
                className="rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  background: `${project.color}20`,
                  border: `1px solid ${project.color}40`,
                  color: project.color,
                }}
              >
                {project.status}
              </span>
            </div>
          </div>

          <div className="p-8">
            <h2 className="mb-1 text-2xl font-black text-white">{project.title}</h2>
            <p className="mb-6 text-sm font-medium" style={{ color: project.color }}>
              {project.subtitle}
            </p>

            {/* Meta */}
            <div className="mb-6 flex flex-wrap gap-4 text-sm text-white/50">
              <span className="flex items-center gap-1.5"><User size={14} /> {project.role}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> {project.duration}</span>
              <span className="flex items-center gap-1.5"><Zap size={14} /> {project.category}</span>
            </div>

            <p className="mb-6 text-sm leading-relaxed text-white/60">{project.longDescription}</p>

            {/* Features */}
            <div className="mb-6">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                Key Features
              </h3>
              <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
                {project.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-white/55">
                    <span
                      className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                      style={{ background: project.color, boxShadow: `0 0 4px ${project.color}` }}
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenge / Solution */}
            <div className="mb-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl p-4" style={{ background: 'rgba(42,111,230,0.06)', border: '1px solid rgba(42,111,230,0.12)' }}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#2A6FE6]/70">Challenge</p>
                <p className="text-sm text-white/55 leading-relaxed">{project.challenges}</p>
              </div>
              <div className="rounded-xl p-4" style={{ background: 'rgba(230,36,41,0.06)', border: '1px solid rgba(230,36,41,0.12)' }}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#E62429]/70">Solution</p>
                <p className="text-sm text-white/55 leading-relaxed">{project.solution}</p>
              </div>
            </div>

            {/* Tech stack */}
            <div className="mb-6">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                      color: project.color,
                      background: `${project.color}10`,
                      border: `1px solid ${project.color}25`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <motion.div
      className="card-hover group relative cursor-pointer overflow-hidden rounded-3xl bg-card-glass"
      style={{ border: `1px solid ${project.color}15` }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onClick={onOpen}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          style={{ filter: 'brightness(0.4)' }}
        />
        <div
          className="absolute inset-0 opacity-60 transition-opacity group-hover:opacity-80"
          style={{
            background: `linear-gradient(135deg, ${project.color}20, transparent 60%)`,
          }}
        />
        {/* Category badge */}
        <div className="absolute left-4 top-4">
          <span
            className="rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide"
            style={{
              background: `${project.color}20`,
              border: `1px solid ${project.color}40`,
              color: project.color,
            }}
          >
            {project.category}
          </span>
        </div>
        {/* Status */}
        <div className="absolute right-4 top-4">
          <span
            className="rounded-full px-2.5 py-1 text-[10px] font-medium"
            style={{
              background: project.status === 'Production' ? 'rgba(230,36,41,0.15)' : 'rgba(255,255,255,0.08)',
              color: project.status === 'Production' ? '#E62429' : 'rgba(255,255,255,0.5)',
              border: `1px solid ${project.status === 'Production' ? 'rgba(230,36,41,0.3)' : 'rgba(255,255,255,0.1)'}`,
            }}
          >
            {project.status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="mb-1 text-lg font-bold text-white group-hover:text-[#E62429] transition-colors">
          {project.title}
        </h3>
        <p className="mb-3 text-xs font-medium" style={{ color: project.color }}>
          {project.subtitle}
        </p>
        <p className="mb-4 text-sm leading-relaxed text-white/50 line-clamp-2">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-full px-2 py-0.5 text-[10px] font-medium"
              style={{
                color: 'rgba(255,255,255,0.5)',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="text-[10px] text-white/30 self-center">+{project.tech.length - 4}</span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/30">{project.duration} · {project.role}</span>
          <div className="flex h-8 w-8 items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: `${project.color}20`, border: `1px solid ${project.color}40` }}>
            <ExternalLink size={14} style={{ color: project.color }} />
          </div>
        </div>
      </div>

      {/* Bottom glow line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
      />
    </motion.div>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(230,36,41,0.04) 0%, transparent 60%)',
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
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#E62429]/60">
            Portfolio
          </p>
          <h2 className="section-title text-white">
            Featured <span style={{ color: '#E62429' }}>Projects</span>
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-[#E62429]/50 to-transparent" />
        </motion.div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={() => setActiveProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  );
}

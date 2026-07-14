'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '@/lib/data';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-4 md:px-12"
        style={{
          background: scrolled
            ? 'rgba(10,10,18,0.85)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
          transition: 'all 0.3s ease',
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
      >
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="group flex items-center gap-2"
        >
          <div
            className="relative flex h-9 w-9 items-center justify-center rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(230,36,41,0.2), rgba(255,182,39,0.2))',
              border: '1px solid rgba(230,36,41,0.3)',
              boxShadow: '0 0 15px rgba(230,36,41,0.2)',
            }}
          >
            <span className="text-sm font-bold text-[#E62429]">YP</span>
          </div>
          <span className="hidden text-sm font-semibold tracking-widest text-white/80 group-hover:text-[#E62429] transition-colors md:block">
            YASH PANCHAL
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <button
                onClick={() => scrollTo(item.href)}
                className="relative text-sm font-medium text-white/50 transition-colors hover:text-[#E62429]"
              >
                {item.label}
                <span
                  className="absolute -bottom-1 left-0 h-px w-0 bg-[#E62429] transition-all duration-300 group-hover:w-full"
                  style={{ boxShadow: '0 0 8px rgba(230,36,41,0.8)' }}
                />
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden items-center gap-3 md:flex">
          {/* <a
            href={personalInfo.resume}
            download
            className="magnetic-btn rounded-full border border-[#E62429]/30 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#E62429] transition-all hover:bg-[#E62429]/10 hover:shadow-lg"
            style={{ boxShadow: '0 0 15px rgba(230,36,41,0.1)' }}
          >
            Resume
          </a> */}
          <a
            href={`https://wa.me/${personalInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic-btn rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:opacity-90"
            style={{
              background: 'linear-gradient(135deg, #E62429, #FFB627)',
              boxShadow: '0 0 20px rgba(230,36,41,0.3)',
            }}
          >
            Hire Me
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block h-px w-6 bg-white/70 transition-all"
              style={{
                transform:
                  menuOpen
                    ? i === 1 ? 'scaleX(0)' : i === 0 ? 'rotate(45deg) translate(3px,3px)' : 'rotate(-45deg) translate(3px,-3px)'
                    : undefined,
              }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
            style={{ background: 'rgba(10,10,18,0.97)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {NAV_ITEMS.map((item, i) => (
              <motion.button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="text-2xl font-semibold text-white/70 hover:text-[#E62429] transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                {item.label}
              </motion.button>
            ))}
            <motion.a
              href={personalInfo.resume}
              download
              className="mt-4 rounded-full border border-[#E62429]/40 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-[#E62429]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Download Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

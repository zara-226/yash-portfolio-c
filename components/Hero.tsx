"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Linkedin,
  Download,
  Eye,
  MessageCircle,
  Instagram,
} from "lucide-react";
import { personalInfo } from "@/lib/data";

const ROLES = [
  "Full Stack Developer",
  "Node.js Backend Engineer",
  "React Native Developer",
];

function TypedText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause) {
      const t = setTimeout(() => setPause(false), 1600);
      return () => clearTimeout(t);
    }
    const current = ROLES[roleIndex];
    if (!deleting && displayed === current) {
      setPause(true);
      setDeleting(true);
      return;
    }
    const timeout = setTimeout(
      () => {
        if (deleting) {
          setDisplayed((d) => d.slice(0, -1));
          if (displayed.length === 1) {
            setDeleting(false);
            setRoleIndex((i) => (i + 1) % ROLES.length);
          }
        } else {
          setDisplayed(current.slice(0, displayed.length + 1));
        }
      },
      deleting ? 45 : 70,
    );
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex, pause]);

  return (
    <span className="text-[#00E5FF] text-glow-primary">
      {displayed}
      <span className="typing-cursor" />
    </span>
  );
}

function AICore() {
  const coreRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const targetRot = useRef({ x: 0, y: 0 });
  const currentRot = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mousePos.current = {
        x: (e.clientX - cx) / cx,
        y: (e.clientY - cy) / cy,
      };
    };
    window.addEventListener("mousemove", onMove);

    let raf: number;
    const animate = () => {
      targetRot.current.x = mousePos.current.y * 15;
      targetRot.current.y = mousePos.current.x * 15;
      currentRot.current.x +=
        (targetRot.current.x - currentRot.current.x) * 0.08;
      currentRot.current.y +=
        (targetRot.current.y - currentRot.current.y) * 0.08;
      if (coreRef.current) {
        coreRef.current.style.transform = `rotateX(${-currentRot.current.x}deg) rotateY(${currentRot.current.y}deg)`;
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const rings = [
    {
      size: 280,
      color: "rgba(0,229,255,0.15)",
      border: "rgba(0,229,255,0.3)",
      duration: 20,
    },
    {
      size: 220,
      color: "rgba(123,97,255,0.1)",
      border: "rgba(123,97,255,0.25)",
      duration: -15,
    },
    {
      size: 160,
      color: "rgba(0,229,255,0.08)",
      border: "rgba(0,229,255,0.2)",
      duration: 10,
    },
  ];

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: 320, height: 320, perspective: "800px" }}
    >
      <div
        ref={coreRef}
        className="relative"
        style={{ transformStyle: "preserve-3d" }}
      >
        {rings.map((ring, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: ring.size,
              height: ring.size,
              top: (320 - ring.size) / 2,
              left: (320 - ring.size) / 2,
              background: ring.color,
              border: `1px solid ${ring.border}`,
              animation: `${ring.duration > 0 ? "rotate-slow" : "rotate-counter"} ${Math.abs(ring.duration)}s linear infinite`,
              boxShadow: `0 0 20px ${ring.border}`,
            }}
          >
            {/* Orbiting dot */}
            <div
              className="absolute h-2 w-2 rounded-full"
              style={{
                top: -4,
                left: ring.size / 4 - 4,
                background: ring.border
                  .replace("0.3", "1")
                  .replace("0.25", "1")
                  .replace("0.2", "1"),
                boxShadow: `0 0 8px ${ring.border}`,
              }}
            />
          </div>
        ))}

        {/* Core sphere */}
        <div
          className="absolute flex items-center justify-center rounded-full"
          style={{
            width: 100,
            height: 100,
            top: 110,
            left: 110,
            background:
              "radial-gradient(circle at 35% 35%, rgba(0,229,255,0.5), rgba(123,97,255,0.3), rgba(5,8,22,0.8))",
            border: "1px solid rgba(0,229,255,0.4)",
            boxShadow:
              "0 0 40px rgba(0,229,255,0.4), 0 0 80px rgba(0,229,255,0.15), inset 0 0 20px rgba(0,229,255,0.1)",
            animation: "energy-pulse 3s ease-in-out infinite",
          }}
        >
          <div
            className="h-8 w-8 rounded-full"
            style={{
              background: "radial-gradient(circle, #00E5FF, #7B61FF)",
              boxShadow: "0 0 20px rgba(0,229,255,0.8)",
            }}
          />
        </div>

        {/* Floating tech labels */}
        {[
          { label: "Node.js", angle: 0, radius: 145, color: "#00E5FF" },
          { label: "React Native", angle: 72, radius: 145, color: "#7B61FF" },
          { label: "Git", angle: 144, radius: 145, color: "#00E5FF" },
          { label: "Docker", angle: 216, radius: 145, color: "#FF3D57" },
          { label: "AWS", angle: 288, radius: 145, color: "#7B61FF" },
        ].map((item, i) => {
          const rad = (item.angle * Math.PI) / 180;
          const x = 160 + item.radius * Math.cos(rad) - 30;
          const y = 160 + item.radius * Math.sin(rad) - 10;
          return (
            <motion.div
              key={i}
              className="absolute rounded-full px-2 py-1 text-[9px] font-bold uppercase tracking-wider"
              style={{
                left: x,
                top: y,
                color: item.color,
                background: `rgba(${item.color === "#00E5FF" ? "0,229,255" : item.color === "#7B61FF" ? "123,97,255" : "255,61,87"},0.1)`,
                border: `1px solid ${item.color}40`,
                boxShadow: `0 0 8px ${item.color}30`,
              }}
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.4,
              }}
            >
              {item.label}
            </motion.div>
          );
        })}
      </div>

      {/* Outer glow ring */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,229,255,0.05) 0%, transparent 70%)",
          boxShadow: "0 0 60px rgba(0,229,255,0.1)",
        }}
      />
    </div>
  );
}

export default function Hero() {
  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden"
      style={{ paddingTop: "5rem" }}
    >
      {/* Radial gradient bg */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,229,255,0.07) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="flex flex-col items-center gap-16 md:flex-row md:gap-8">
          {/* Left: Text */}
          <div className="flex-1 text-center md:text-left">
            {/* Badge */}
            <motion.div
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5"
              style={{
                borderColor: "rgba(0,229,255,0.2)",
                background: "rgba(0,229,255,0.05)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span
                className="h-2 w-2 rounded-full bg-[#00E5FF]"
                style={{
                  boxShadow: "0 0 6px #00E5FF",
                  animation: "pulse-glow 2s infinite",
                }}
              />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#00E5FF]/80">
                Available for hire
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h1 className="mb-2 text-5xl font-black leading-none tracking-tight md:text-7xl">
                <span className="block text-white/50 text-2xl font-medium tracking-widest uppercase mb-3">
                  Hi, I&apos;m
                </span>
                <span className="block text-white">Yash</span>
                <span
                  className="block"
                  style={{
                    color: "#00E5FF",
                    textShadow: "0 0 30px rgba(0,229,255,0.5)",
                  }}
                >
                  Panchal
                </span>
              </h1>
            </motion.div>

            {/* Typed role */}
            <motion.p
              className="mb-8 text-xl font-semibold md:text-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <TypedText />
            </motion.p>

            {/* Description */}
            <motion.p
              className="mb-10 max-w-lg text-base leading-relaxed text-white/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              2.5+ years building scalable Node.js backends, cross-platform
              React Native apps, and microservices architecture. Based in
              Dungarpur, Rajasthan.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="mb-10 flex flex-wrap justify-center gap-4 md:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <a
                href={personalInfo.resume}
                download
                className="magnetic-btn flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{
                  background: "linear-gradient(135deg, #00E5FF, #7B61FF)",
                  boxShadow: "0 0 30px rgba(0,229,255,0.4)",
                }}
              >
                <Download size={16} />
                Download Resume
              </a>
              <button
                onClick={scrollToProjects}
                className="magnetic-btn flex items-center gap-2 rounded-full border border-[#00E5FF]/30 px-7 py-3 text-sm font-semibold text-white/80 backdrop-blur transition-all hover:border-[#00E5FF]/60 hover:text-white"
              >
                <Eye size={16} />
                View Projects
              </button>
              <a
                href={`https://wa.me/${personalInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-btn flex items-center gap-2 rounded-full border border-[#FF3D57]/30 px-7 py-3 text-sm font-semibold text-[#FF3D57]/80 transition-all hover:border-[#FF3D57]/60 hover:bg-[#FF3D57]/10 hover:text-[#FF3D57]"
              >
                <MessageCircle size={16} />
                Hire Me
              </a>
            </motion.div>

            {/* Social icons */}
            <motion.div
              className="flex justify-center gap-4 md:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
            >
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all hover:border-[#00E5FF]/40 hover:text-[#00E5FF]"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: AI Core */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          >
            <AICore />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-white/30">
            Scroll
          </span>
          <motion.div
            className="h-8 w-px bg-gradient-to-b from-[#00E5FF]/50 to-transparent"
            animate={{ scaleY: [1, 0.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  );
}

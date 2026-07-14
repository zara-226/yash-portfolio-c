'use client';
import { motion } from 'framer-motion';

export default function BotOrb({ size = 28, animate = true }: { size?: number; animate?: boolean }) {
  const s = size;
  const cx = s / 2;
  const cy = s / 2;
  const r = s * 0.46;

  const Wrap = ({ children }: { children: React.ReactNode }) =>
    animate ? (
      <motion.div
        animate={{
          y: [0, -size * 0.06, 0],
          rotate: [-3, 3, -3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ width: s, height: s }}
      >
        {children}
      </motion.div>
    ) : (
      <>{children}</>
    );

  return (
    <Wrap>
      <motion.svg
        width={s}
        height={s}
        viewBox={`0 0 ${s} ${s}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={animate ? { filter: ['drop-shadow(0 0 2px rgba(230,36,41,0.4))', 'drop-shadow(0 0 6px rgba(230,36,41,0.7))', 'drop-shadow(0 0 2px rgba(230,36,41,0.4))'] } : {}}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <defs>
          {/* 3D helmet gradient — metallic crimson-gold */}
          <radialGradient id="helmetGrad3D" cx="38%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#FFD75E" />
            <stop offset="15%" stopColor="#E62429" />
            <stop offset="50%" stopColor="#A01820" />
            <stop offset="85%" stopColor="#4A0A12" />
            <stop offset="100%" stopColor="#1E0408" />
          </radialGradient>

          {/* Gold faceplate gradient */}
          <linearGradient id="goldFace3D" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE5A0" />
            <stop offset="30%" stopColor="#FFD54F" />
            <stop offset="60%" stopColor="#D4A017" />
            <stop offset="100%" stopColor="#8B6914" />
          </linearGradient>

          {/* Visor gradient — glowing */}
          <linearGradient id="visorGlow3D" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2A6FE6" stopOpacity="0.2" />
            <stop offset="20%" stopColor="#FFB627" stopOpacity="1" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="80%" stopColor="#FFB627" stopOpacity="1" />
            <stop offset="100%" stopColor="#2A6FE6" stopOpacity="0.2" />
          </linearGradient>

          {/* Arc reactor gradient */}
          <radialGradient id="reactorGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="30%" stopColor="#FFD54F" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#E62429" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#E62429" stopOpacity="0" />
          </radialGradient>

          {/* 3D depth shadow */}
          <filter id="depth3D" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy={s * 0.02} stdDeviation={s * 0.015} floodColor="#000" floodOpacity="0.5" />
          </filter>

          {/* Visor glow filter */}
          <filter id="visorBlur3D" x="-50%" y="-200%" width="200%" height="500%">
            <feGaussianBlur stdDeviation="1.5" />
          </filter>

          {/* Inner shadow for depth */}
          <radialGradient id="innerShadow" cx="50%" cy="50%" r="50%">
            <stop offset="60%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.5" />
          </radialGradient>

          {/* Highlight gloss */}
          <radialGradient id="gloss3D" cx="35%" cy="25%" r="40%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          <clipPath id="helmetClip3D">
            <circle cx={cx} cy={cy} r={r} />
          </clipPath>
        </defs>

        {/* Outer glow ring */}
        <circle
          cx={cx} cy={cy} r={r + s * 0.05}
          stroke="#E62429"
          strokeWidth={s * 0.012}
          strokeOpacity={0.3}
          fill="none"
        />

        {/* Helmet sphere base — 3D metallic */}
        <g filter="url(#depth3D)">
          <circle cx={cx} cy={cy} r={r} fill="url(#helmetGrad3D)" />
        </g>

        {/* Clipped inner details */}
        <g clipPath="url(#helmetClip3D)">
          {/* Inner shadow for 3D depth */}
          <circle cx={cx} cy={cy} r={r} fill="url(#innerShadow)" />

          {/* Top crown highlight */}
          <ellipse
            cx={cx - r * 0.15} cy={cy - r * 0.5}
            rx={r * 0.5} ry={r * 0.18}
            fill="rgba(255,255,255,0.12)"
          />

          {/* Left cheek shadow */}
          <ellipse
            cx={cx - r * 0.5} cy={cy + r * 0.2}
            rx={r * 0.3} ry={r * 0.45}
            fill="rgba(0,0,0,0.3)"
          />

          {/* Right cheek highlight */}
          <ellipse
            cx={cx + r * 0.45} cy={cy - r * 0.05}
            rx={r * 0.22} ry={r * 0.35}
            fill="rgba(255,255,255,0.06)"
          />

          {/* Gold brow ridge — 3D beveled */}
          <rect
            x={cx - r * 0.72} y={cy - r * 0.3}
            width={r * 1.44} height={r * 0.12}
            rx={r * 0.06}
            fill="url(#goldFace3D)"
            opacity={0.9}
          />
          {/* Brow highlight */}
          <rect
            x={cx - r * 0.7} y={cy - r * 0.29}
            width={r * 1.4} height={r * 0.03}
            rx={r * 0.02}
            fill="rgba(255,255,255,0.3)"
          />

          {/* ── VISOR ── */}
          {/* Visor dark recess */}
          <rect
            x={cx - r * 0.72} y={cy - r * 0.17}
            width={r * 1.44} height={r * 0.3}
            rx={r * 0.08}
            fill="#08080C"
          />

          {/* Visor glow base */}
          <motion.rect
            x={cx - r * 0.68} y={cy - r * 0.14}
            width={r * 1.36} height={r * 0.24}
            rx={r * 0.06}
            fill="url(#visorGlow3D)"
            filter="url(#visorBlur3D)"
            animate={animate ? { opacity: [0.6, 1, 0.6] } : {}}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Left eye */}
          <motion.rect
            x={cx - r * 0.65} y={cy - r * 0.12}
            width={r * 0.52} height={r * 0.2}
            rx={r * 0.05}
            fill="url(#visorGlow3D)"
            animate={animate ? { opacity: [0.7, 1, 0.7] } : {}}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          />

          {/* Right eye */}
          <motion.rect
            x={cx + r * 0.13} y={cy - r * 0.12}
            width={r * 0.52} height={r * 0.2}
            rx={r * 0.05}
            fill="url(#visorGlow3D)"
            animate={animate ? { opacity: [0.7, 1, 0.7] } : {}}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          />

          {/* Visor bridge */}
          <rect
            x={cx - r * 0.05} y={cy - r * 0.11}
            width={r * 0.1} height={r * 0.18}
            fill="#08080C"
          />

          {/* Gold visor frame top */}
          <rect
            x={cx - r * 0.72} y={cy - r * 0.18}
            width={r * 1.44} height={r * 0.04}
            rx={r * 0.02}
            fill="url(#goldFace3D)"
            opacity={0.8}
          />
          {/* Gold visor frame bottom */}
          <rect
            x={cx - r * 0.72} y={cy + r * 0.13}
            width={r * 1.44} height={r * 0.035}
            rx={r * 0.02}
            fill="url(#goldFace3D)"
            opacity={0.7}
          />

          {/* Chin panel — darker metallic */}
          <path
            d={`M ${cx - r * 0.5} ${cy + r * 0.3} L ${cx + r * 0.5} ${cy + r * 0.3} L ${cx + r * 0.35} ${cy + r * 0.65} L ${cx - r * 0.35} ${cy + r * 0.65} Z`}
            fill="rgba(0,0,0,0.5)"
          />

          {/* Chin gold accent */}
          <line
            x1={cx - r * 0.28} y1={cy + r * 0.4}
            x2={cx + r * 0.28} y2={cy + r * 0.4}
            stroke="url(#goldFace3D)"
            strokeWidth={r * 0.035}
            strokeOpacity={0.8}
          />

          {/* Arc reactor on chin — small glowing core */}
          <motion.circle
            cx={cx} cy={cy + r * 0.48}
            r={r * 0.08}
            fill="url(#reactorGrad)"
            animate={animate ? { scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] } : {}}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: `${cx}px ${cy + r * 0.48}px` }}
          />

          {/* Panel separation lines */}
          <line
            x1={cx - r * 0.72} y1={cy + r * 0.3}
            x2={cx + r * 0.72} y2={cy + r * 0.3}
            stroke="rgba(255,200,100,0.15)"
            strokeWidth={s * 0.012}
          />

          {/* Side panel lines for 3D detail */}
          <line
            x1={cx - r * 0.6} y1={cy - r * 0.05}
            x2={cx - r * 0.72} y2={cy + r * 0.15}
            stroke="rgba(255,200,100,0.1)"
            strokeWidth={s * 0.01}
          />
          <line
            x1={cx + r * 0.6} y1={cy - r * 0.05}
            x2={cx + r * 0.72} y2={cy + r * 0.15}
            stroke="rgba(255,200,100,0.1)"
            strokeWidth={s * 0.01}
          />

          {/* Gloss highlight overlay */}
          <circle cx={cx} cy={cy} r={r} fill="url(#gloss3D)" />
        </g>

        {/* Outer gold rim */}
        <circle
          cx={cx} cy={cy} r={r}
          stroke="url(#goldFace3D)"
          strokeWidth={s * 0.02}
          fill="none"
          opacity={0.6}
        />
      </motion.svg>
    </Wrap>
  );
}

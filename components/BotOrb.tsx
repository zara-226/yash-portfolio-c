'use client';
import { motion } from 'framer-motion';

export default function BotOrb({ size = 28 }: { size?: number }) {
  const s = size;
  const cx = s / 2;
  const cy = s / 2;
  const r = s * 0.46;

  return (
    <svg
      width={s}
      height={s}
      viewBox={`0 0 ${s} ${s}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Main helmet gradient */}
        <radialGradient id="helmetGrad" cx="42%" cy="36%" r="60%">
          <stop offset="0%" stopColor="#C0C8D8" />
          <stop offset="55%" stopColor="#6A7688" />
          <stop offset="100%" stopColor="#1E2230" />
        </radialGradient>

        {/* Gold accent gradient */}
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B8860B" />
          <stop offset="40%" stopColor="#FFD54F" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>

        {/* Visor glow gradient */}
        <linearGradient id="visorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF3D57" stopOpacity="0.3" />
          <stop offset="30%" stopColor="#FF6B35" stopOpacity="1" />
          <stop offset="50%" stopColor="#FFD54F" stopOpacity="1" />
          <stop offset="70%" stopColor="#FF6B35" stopOpacity="1" />
          <stop offset="100%" stopColor="#FF3D57" stopOpacity="0.3" />
        </linearGradient>

        {/* Visor blur glow */}
        <filter id="visorGlow" x="-40%" y="-200%" width="180%" height="500%">
          <feGaussianBlur stdDeviation="1.2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* Outer rim glow */}
        <filter id="rimGlow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        <clipPath id="helmetClip">
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>

      {/* Outer glow ring */}
      <circle
        cx={cx} cy={cy} r={r + s * 0.06}
        stroke="#FF6B35"
        strokeWidth={s * 0.015}
        strokeOpacity={0.35}
        fill="none"
        filter="url(#rimGlow)"
      />

      {/* Helmet sphere base */}
      <circle cx={cx} cy={cy} r={r} fill="url(#helmetGrad)" />

      {/* Clipped inner details */}
      <g clipPath="url(#helmetClip)">
        {/* Top crown panel highlight */}
        <ellipse
          cx={cx} cy={cy - r * 0.55}
          rx={r * 0.55} ry={r * 0.22}
          fill="rgba(255,255,255,0.1)"
        />

        {/* Left cheek shadow */}
        <ellipse
          cx={cx - r * 0.55} cy={cy + r * 0.15}
          rx={r * 0.35} ry={r * 0.5}
          fill="rgba(0,0,0,0.25)"
        />

        {/* Right cheek highlight */}
        <ellipse
          cx={cx + r * 0.5} cy={cy - r * 0.1}
          rx={r * 0.25} ry={r * 0.4}
          fill="rgba(255,255,255,0.07)"
        />

        {/* Gold brow ridge */}
        <rect
          x={cx - r * 0.72} y={cy - r * 0.28}
          width={r * 1.44} height={r * 0.1}
          rx={r * 0.05}
          fill="url(#goldGrad)"
          opacity={0.85}
        />

        {/* ── VISOR ── */}
        {/* Visor slot (dark recess) */}
        <rect
          x={cx - r * 0.72} y={cy - r * 0.16}
          width={r * 1.44} height={r * 0.28}
          rx={r * 0.06}
          fill="#0A0C14"
        />

        {/* Left eye glow */}
        <rect
          x={cx - r * 0.68} y={cy - r * 0.13}
          width={r * 0.56} height={r * 0.22}
          rx={r * 0.05}
          fill="url(#visorGrad)"
          filter="url(#visorGlow)"
        />

        {/* Right eye glow */}
        <rect
          x={cx + r * 0.12} y={cy - r * 0.13}
          width={r * 0.56} height={r * 0.22}
          rx={r * 0.05}
          fill="url(#visorGrad)"
          filter="url(#visorGlow)"
        />

        {/* Visor bridge */}
        <rect
          x={cx - r * 0.06} y={cy - r * 0.12}
          width={r * 0.12} height={r * 0.2}
          fill="#0A0C14"
        />

        {/* Gold visor frame top */}
        <rect
          x={cx - r * 0.72} y={cy - r * 0.17}
          width={r * 1.44} height={r * 0.05}
          rx={r * 0.02}
          fill="url(#goldGrad)"
          opacity={0.7}
        />
        {/* Gold visor frame bottom */}
        <rect
          x={cx - r * 0.72} y={cy + r * 0.12}
          width={r * 1.44} height={r * 0.04}
          rx={r * 0.02}
          fill="url(#goldGrad)"
          opacity={0.6}
        />

        {/* Chin panel */}
        <path
          d={`M ${cx - r * 0.55} ${cy + r * 0.28} L ${cx + r * 0.55} ${cy + r * 0.28} L ${cx + r * 0.4} ${cy + r * 0.62} L ${cx - r * 0.4} ${cy + r * 0.62} Z`}
          fill="rgba(0,0,0,0.4)"
        />

        {/* Chin gold accent line */}
        <line
          x1={cx - r * 0.3} y1={cy + r * 0.38}
          x2={cx + r * 0.3} y2={cy + r * 0.38}
          stroke="url(#goldGrad)"
          strokeWidth={r * 0.04}
          strokeOpacity={0.7}
        />

        {/* Panel separation lines */}
        <line
          x1={cx - r * 0.72} y1={cy + r * 0.28}
          x2={cx + r * 0.72} y2={cy + r * 0.28}
          stroke="rgba(180,180,180,0.15)"
          strokeWidth={s * 0.015}
        />
      </g>

      {/* Outer helmet rim */}
      <circle
        cx={cx} cy={cy} r={r}
        stroke="url(#goldGrad)"
        strokeWidth={s * 0.022}
        fill="none"
        opacity={0.55}
      />
    </svg>
  );
}

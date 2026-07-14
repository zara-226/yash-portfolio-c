"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS = [
  "Initializing system...",
  "Loading core modules...",
  "Connecting APIs...",
  "Loading projects data...",
  "Configuring AI assistant...",
  "Rendering portfolio...",
  "System ready.",
];

export default function LoadingScreen({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 3 + 2; // +2 to +5

      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setProgress(100);

        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 200);
        }, 100);

        return;
      }

      setProgress(p);
      setStepIndex(
        Math.min(Math.floor((p / 100) * STEPS.length), STEPS.length - 1),
      );
    }, 50);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "#0A0A12" }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Scan lines overlay */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="scan-line absolute inset-0 h-[200%]" />
          </div>

          {/* Central orb */}
          <div className="relative mb-12 flex items-center justify-center">
            <div className="hud-ring" style={{ width: 160, height: 160 }} />
            <div
              className="hud-ring-counter"
              style={{ width: 120, height: 120 }}
            />
            <div
              className="relative flex h-20 w-20 items-center justify-center rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(230,36,41,0.3) 0%, rgba(230,36,41,0.05) 70%)",
                boxShadow:
                  "0 0 40px rgba(230,36,41,0.5), 0 0 80px rgba(230,36,41,0.2)",
              }}
            >
              <motion.div
                className="h-8 w-8 rounded-full"
                style={{
                  background: "radial-gradient(circle, #E62429, #FFB627)",
                }}
                animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </div>

          {/* Title */}
          <motion.div
            className="mb-2 text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="shimmer-text text-2xl font-bold tracking-widest uppercase">
              Yash Panchal
            </span>
          </motion.div>

          <p className="mb-8 text-xs tracking-[0.3em] uppercase text-white/30">
            Portfolio OS v2.5
          </p>

          {/* Step text */}
          <div className="mb-4 h-5 text-sm font-mono text-[#E62429]/70">
            <AnimatePresence mode="wait">
              <motion.span
                key={stepIndex}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.3 }}
              >
                {STEPS[stepIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Progress bar */}
          <div className="relative h-[2px] w-64 overflow-hidden rounded-full bg-white/5">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                background: "linear-gradient(90deg, #E62429, #FFB627)",
                boxShadow: "0 0 8px rgba(230,36,41,0.8)",
              }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1, ease: "linear" }}
            />
          </div>

          <p className="mt-2 font-mono text-xs text-white/20">
            {Math.round(progress)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

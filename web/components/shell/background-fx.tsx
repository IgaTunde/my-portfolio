"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import { useEffect } from "react";

function Glow({
  className,
  color,
  delay = 0,
  duration = 18,
  drift = 120,
}: {
  className: string;
  color: string;
  delay?: number;
  duration?: number;
  drift?: number;
}) {
  return (
    <motion.div
      className={className}
      style={{ background: color }}
      initial={{ opacity: 0.28, scale: 0.92 }}
      animate={{
        opacity: [0.28, 0.55, 0.35],
        scale: [0.92, 1.16, 1.02],
        x: [0, drift, -drift * 0.7, 0],
        y: [0, -drift * 0.75, drift * 0.55, 0],
      }}
      transition={{
        delay,
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export default function BackgroundFX() {
  // Cursor reactive parallax glow
  const mx = useMotionValue(-9999);
  const my = useMotionValue(-9999);

  // Spring smoothing so it feels premium, not jittery
  const sx = useSpring(mx, { stiffness: 120, damping: 20, mass: 0.2 });
  const sy = useSpring(my, { stiffness: 120, damping: 20, mass: 0.2 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };

    const onLeave = () => {
      // move it off-canvas when cursor leaves window
      mx.set(-9999);
      my.set(-9999);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [mx, my]);

  // Build a radial gradient that follows the cursor
  const cursorGlow = useMotionTemplate`radial-gradient(520px 360px at ${sx}px ${sy}px, rgba(99,102,241,0.22), transparent 62%)`;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Cursor reactive parallax glow (keeps your colors) */}
      <motion.div
        className="absolute inset-0"
        style={{ backgroundImage: cursorGlow }}
      />

      {/* Floating glows (more visible drift) */}
      <Glow
        className="absolute -top-40 -left-40 h-[560px] w-[560px] rounded-full blur-3xl"
        color="rgba(99,102,241,0.95)" // indigo (unchanged)
        delay={0}
        duration={16}
        drift={150}
      />

      <Glow
        className="absolute top-[18%] -right-56 h-[680px] w-[680px] rounded-full blur-3xl"
        color="rgba(16,185,129,0.45)" // emerald (unchanged)
        delay={0.6}
        duration={20}
        drift={170}
      />

      <Glow
        className="absolute -bottom-64 left-[16%] h-[760px] w-[760px] rounded-full blur-3xl"
        color="rgba(236,72,153,0.35)" // pink (unchanged)
        delay={1.2}
        duration={24}
        drift={190}
      />

      {/* Grain (unchanged) */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='.25'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Vignette (unchanged) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 30%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </div>
  );
}

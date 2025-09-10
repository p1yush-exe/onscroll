"use client";

import {
  motion,
  useTransform,
  type MotionValue,
  useSpring,
} from "framer-motion";

type LogoProps = { progress: MotionValue<number> };

export default function Logo({ progress }: LogoProps) {
  // Reveal after the boxes complete their sequence
  const rawOpacity = useTransform(progress, [0.75, 0.95], [0, 1]);
  const rawScale = useTransform(progress, [0.75, 0.95], [0.85, 1]);
  const rawY = useTransform(progress, [0.75, 0.95], ["3vh", "0vh"]);

  // Springs for extra smoothness and reduced jank
  const opacity = useSpring(rawOpacity, { stiffness: 80, damping: 20 });
  const scale = useSpring(rawScale, { stiffness: 120, damping: 18 });
  const y = useSpring(rawY, { stiffness: 120, damping: 18 });

  return (
    <motion.div
      className="pointer-events-none absolute bottom-72 left-1/2 -translate-x-1/2 flex items-center justify-center"
      aria-label="Saturnalia logo"
      style={{ opacity, scale, y }}
    >
      <div className="relative flex flex-col items-center justify-center text-center">
        {/* Futuristic planet glyph with rings (outlined, glowing) */}
        <motion.svg
          width="144"
          height="144"
          viewBox="0 0 144 144"
          fill="none"
          className="mb-4"
          aria-hidden="true"
          initial={false}
        >
          <circle
            cx="72"
            cy="72"
            r="26"
            stroke="rgba(245,158,11,0.9)"
            strokeWidth="2"
          />
          <ellipse
            cx="72"
            cy="72"
            rx="56"
            ry="18"
            transform="rotate(-16 72 72)"
            stroke="rgba(245,158,11,0.6)"
            strokeWidth="2"
          />
          <ellipse
            cx="72"
            cy="72"
            rx="58"
            ry="20"
            transform="rotate(-16 72 72)"
            stroke="rgba(245,158,11,0.25)"
            strokeWidth="1"
          />
        </motion.svg>

        <h1 className="text-pretty font-sans text-3xl font-semibold tracking-[0.35em] text-amber-300 md:text-5xl">
          SATURNALIA
        </h1>
        <p className="mt-2 max-w-md text-center text-sm leading-relaxed text-amber-100/80 md:text-base">
          Minimal. Futuristic. Immersive.
        </p>
      </div>
    </motion.div>
  );
}

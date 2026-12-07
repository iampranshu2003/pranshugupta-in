"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useRef } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
};

export function Reveal({
  children,
  delay = 0,
  className,
  immediate = false,
}: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, delay, ease: EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  // Never hide scrolled sections at opacity: 0 (avoids blank gaps on fast scroll).
  // Content stays immediately visible and smoothly settles upward as it enters view.
  return (
    <motion.div
      initial={{ y: 16 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px 100px 0px" }}
      transition={{ duration: 0.45, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type MaskLineProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

// Apple / editorial masked slide-up reveal for big display lines
export function MaskLine({ children, delay = 0, className }: MaskLineProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={`block ${className ?? ""}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        initial={{ y: "108%", opacity: 0.2 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.68, delay, ease: EASE }}
        className={`block ${className ?? ""}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

type MagneticProps = {
  children: React.ReactNode;
  strength?: number;
  className?: string;
};

// Subtle spring magnetic pull on desktop hover
export function Magnetic({
  children,
  strength = 0.22,
  className = "inline-block",
}: MagneticProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24 });
  const springY = useSpring(y, { stiffness: 320, damping: 24 });

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(dx);
    y.set(dy);
  }

  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type SpotlightCardProps = {
  children: React.ReactNode;
  className?: string;
};

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`spotlight-card rounded-2xl ${className}`}
    >
      {children}
    </div>
  );
}

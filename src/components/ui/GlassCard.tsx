"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

// ===== Padding map hoisted outside component to prevent re-creation on render =====
const PADDING_MAP = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
  xl: "p-10",
} as const;

// ===== Motion elements hoisted as stable references =====
// We avoid motion[as] dynamic lookup (creates new component type each render = focus loss)
const MotionDiv = motion.div;
const MotionArticle = motion.article;
const MotionSection = motion.section;

const MOTION_MAP = {
  div: MotionDiv,
  article: MotionArticle,
  section: MotionSection,
} as const;

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  padding?: keyof typeof PADDING_MAP;
  as?: keyof typeof MOTION_MAP;
}

export function GlassCard({
  children,
  className,
  hover = true,
  glow = false,
  padding = "md",
  as = "div",
}: GlassCardProps) {
  // Stable component reference — never changes between renders
  const Component = MOTION_MAP[as];

  return (
    <Component
      className={cn(
        "relative rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl",
        "transition-all duration-500",
        PADDING_MAP[padding],
        hover && "hover:border-emerald-500/20 hover:bg-white/[0.06]",
        glow && "shadow-[0_0_30px_rgba(52,211,153,0.08)]",
        className
      )}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {glow && (
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-emerald-500/[0.05] to-transparent" />
      )}
      <div className="relative z-10">{children}</div>
    </Component>
  );
}

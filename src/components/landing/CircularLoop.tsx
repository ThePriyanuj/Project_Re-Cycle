"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { LucideProps } from "lucide-react";
import {
  ClipboardList,
  ScanSearch,
  PackageCheck,
  BadgeCheck,
  ShoppingBag,
  Award,
  ChevronDown,
} from "lucide-react";
import { circularLoopStages } from "@/lib/circularLoopData";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  ClipboardList,
  ScanSearch,
  PackageCheck,
  BadgeCheck,
  ShoppingBag,
  Award,
};

export function CircularLoop() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="relative py-32 overflow-hidden" id="circular-loop">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/[0.02] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-500/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400/80 mb-4">
              Operational Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-outfit tracking-tight">
              The{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Circular Loop
              </span>
            </h2>
            <p className="mt-4 mx-auto max-w-2xl text-base text-slate-400 leading-relaxed">
              Every item passes through 6 verified stages — from senior listing
              to junior handover. Click each stage to see the details.
            </p>
            {/* Stage progress */}
            <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-2.5 backdrop-blur-md">
              {circularLoopStages.map((s, i) => (
                <div key={s.id} className="flex items-center gap-2">
                  <div
                    className="h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold border"
                    style={{
                      borderColor: `${s.color}40`,
                      backgroundColor: `${s.color}15`,
                      color: s.color,
                    }}
                  >
                    {s.stage}
                  </div>
                  {i < circularLoopStages.length - 1 && (
                    <div className="hidden sm:block w-4 h-px bg-white/10" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Stage cards */}
        <StaggerContainer staggerDelay={0.06} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {circularLoopStages.map((stage) => {
            const Icon = iconMap[stage.icon] || ClipboardList;
            const isExpanded = expandedId === stage.id;

            return (
              <StaggerItem key={stage.id}>
                <motion.div
                  layout
                  onClick={() => toggleExpand(stage.id)}
                  className={`relative cursor-pointer rounded-2xl border transition-all duration-500 overflow-hidden ${
                    isExpanded
                      ? "border-emerald-500/30 bg-white/[0.06]"
                      : "border-white/[0.08] bg-white/[0.03] hover:border-white/[0.15] hover:bg-white/[0.05]"
                  }`}
                >
                  {/* Main content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-xl"
                          style={{ backgroundColor: `${stage.color}15` }}
                        >
                          <Icon
                            className="h-6 w-6"
                            style={{ color: stage.color }}
                          />
                        </div>
                        <div
                          className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold"
                          style={{
                            backgroundColor: `${stage.color}20`,
                            color: stage.color,
                          }}
                        >
                          {stage.stage}
                        </div>
                      </div>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="h-4 w-4 text-slate-500" />
                      </motion.div>
                    </div>

                    <h3 className="text-lg font-semibold text-white font-outfit mb-1">
                      {stage.title}
                    </h3>
                    <p className="text-xs font-medium uppercase tracking-wider mb-3" style={{ color: stage.color }}>
                      {stage.tagline}
                    </p>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>

                  {/* Expanded details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-white/[0.06]">
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                            Details
                          </p>
                          <ul className="space-y-2">
                            {stage.details.map((detail, i) => (
                              <motion.li
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="flex items-start gap-2 text-sm text-slate-300"
                              >
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0"
                                  style={{ backgroundColor: stage.color }}
                                />
                                {detail}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}

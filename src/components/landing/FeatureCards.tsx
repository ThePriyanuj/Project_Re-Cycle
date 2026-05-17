"use client";

import {
  Recycle,
  BarChart3,
  BookOpen,
  Award,
  ShieldCheck,
  Users,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { BentoGrid } from "@/components/ui/BentoGrid";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";

const features = [
  {
    icon: Recycle,
    title: "Circular Resource Loop",
    description:
      "Seniors list textbooks, drafting tools, and lab gear. Juniors acquire them for free through a verified institutional handover at the MSSC Centre.",
    gradient: "from-emerald-500/20",
    iconColor: "text-emerald-400",
  },
  {
    icon: BarChart3,
    title: "Impact Dashboard",
    description:
      "Track your contribution in real-time — impact score, items exchanged, SDG progress, and certification milestones, all on one screen.",
    gradient: "from-cyan-500/20",
    iconColor: "text-cyan-400",
  },
  {
    icon: BookOpen,
    title: "Verified Catalog",
    description:
      "Browse RC-tagged, quality-verified items across 6 categories: books, drawing instruments, lab coats, lab equipment, calculators, and devices.",
    gradient: "from-teal-500/20",
    iconColor: "text-teal-400",
  },
  {
    icon: Award,
    title: "Auto Certification",
    description:
      "Earn MSSC-endorsed certificates at milestone thresholds — Contributor (1st), Leader (10th), and Resource Steward (25th exchange).",
    gradient: "from-amber-500/20",
    iconColor: "text-amber-400",
  },
  {
    icon: ShieldCheck,
    title: "Institutional Trust",
    description:
      "Mandatory @aec.ac.in email authentication for all transactions. Every item is physically verified and asset-tagged by MSSC staff.",
    gradient: "from-violet-500/20",
    iconColor: "text-violet-400",
  },
  {
    icon: Users,
    title: "11 Departments",
    description:
      "Civil, Mechanical, Electrical, Chemical, ETE, CSE, IPE, Instrumentation, MCA, M.Tech, and Ph.D. — all branches united by one loop.",
    gradient: "from-green-500/20",
    iconColor: "text-green-400",
  },
];

export function FeatureCards() {
  return (
    <section className="relative py-32 overflow-hidden" id="features">
      {/* Section background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400/80 mb-4">
              Platform Features
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-outfit tracking-tight">
              Built for{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                institutional sustainability
              </span>
            </h2>
            <p className="mt-4 mx-auto max-w-2xl text-base text-slate-400 leading-relaxed">
              A complete platform ensuring no technical resource at AEC goes to waste — verified, tracked, and celebrated.
            </p>
          </div>
        </ScrollReveal>

        {/* Feature grid */}
        <StaggerContainer staggerDelay={0.08}>
          <BentoGrid columns={3}>
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <StaggerItem key={feature.title}>
                  <GlassCard hover glow className="h-full">
                    <div
                      className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} to-transparent`}
                    >
                      <Icon className={`h-6 w-6 ${feature.iconColor}`} />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-white font-outfit">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </GlassCard>
                </StaggerItem>
              );
            })}
          </BentoGrid>
        </StaggerContainer>
      </div>
    </section>
  );
}

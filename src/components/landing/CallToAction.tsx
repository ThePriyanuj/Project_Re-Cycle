"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Globe } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { sdgGoals } from "@/lib/mockData";

export function CallToAction() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/nature-aerial.png"
          alt=""
          fill
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1F12] via-[#0A1F12]/90 to-[#0A1F12]" />
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-emerald-500/[0.06] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-teal-500/[0.04] rounded-full blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* SDG Progress Section */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400/80 mb-4">
              UN Sustainable Development Goals
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-outfit tracking-tight leading-tight">
              Aligned with{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                global goals
              </span>
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
            {sdgGoals.map((goal) => {
              const pct = Math.round((goal.currentValue / goal.targetValue) * 100);
              return (
                <div
                  key={goal.number}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-6"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{goal.icon}</span>
                    <div>
                      <span className="text-xs font-bold text-slate-500">SDG {goal.number}</span>
                      <h3 className="text-sm font-semibold text-white font-outfit leading-tight">
                        {goal.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {goal.description}
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">{goal.target}</span>
                      <span className="text-white font-medium">{pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: goal.color,
                          boxShadow: `0 0 10px ${goal.color}40`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* CTA */}
        <div className="text-center">
          <ScrollReveal>
            <motion.div
              className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/20"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Globe className="h-8 w-8 text-emerald-400" />
            </motion.div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-outfit tracking-tight leading-tight">
              Ready to close the loop?
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="mt-4 text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
              Whether you&#39;re a senior with gear to pass forward or a junior looking for
              affordable resources — the MSSC Centre is waiting.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/dashboard"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-emerald-500/25 transition-all duration-300 hover:shadow-emerald-500/40 hover:scale-[1.02]"
              >
                <span className="relative z-10">Open Dashboard</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </Link>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-base font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/20"
              >
                Browse Catalog
              </Link>
            </div>
          </ScrollReveal>

          {/* Trust badges */}
          <ScrollReveal delay={0.4}>
            <div className="mt-14 flex flex-wrap items-center justify-center gap-8 text-sm text-slate-500">
              {["Millennium Fellowship", "MSSC Endorsed", "@aec.ac.in Only", "UN SDG Aligned"].map(
                (badge) => (
                  <span key={badge} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/50" />
                    {badge}
                  </span>
                )
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

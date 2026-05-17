"use client";

import { itemCategories, sdgGoals, certificationTiers } from "@/lib/mockData";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ImpactChart() {
  const maxCount = Math.max(...itemCategories.map((c) => c.count));
  const totalItems = itemCategories.reduce((sum, c) => sum + c.count, 0);

  return (
    <div className="space-y-6">
      {/* Item Category Breakdown */}
      <ScrollReveal>
        <GlassCard hover={false} padding="lg" className="relative overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-semibold text-white font-outfit">
                Item Breakdown
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                By category ({totalItems} total items)
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {itemCategories.map((category) => {
              const percentage = (category.count / maxCount) * 100;
              return (
                <div key={category.type} className="group">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{category.icon}</span>
                      <span className="text-slate-300 font-medium group-hover:text-white transition-colors">
                        {category.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-500">{category.basePoints} pts/item</span>
                      <span className="text-slate-400 tabular-nums font-medium">
                        {category.count}
                      </span>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-white/[0.04] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out group-hover:opacity-100 opacity-80"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: category.color,
                        boxShadow: `0 0 10px ${category.color}40`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </ScrollReveal>

      {/* Certification Tiers */}
      <ScrollReveal delay={0.1}>
        <GlassCard hover={false} padding="lg">
          <h3 className="text-lg font-semibold text-white font-outfit mb-4">
            Certification Tiers
          </h3>
          <div className="space-y-3">
            {certificationTiers.map((tier) => (
              <div
                key={tier.name}
                className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
              >
                <span className="text-2xl">{tier.icon}</span>
                <div className="flex-1">
                  <span className="text-sm font-semibold text-white">{tier.title}</span>
                  <p className="text-xs text-slate-500">
                    After {tier.threshold} exchange{tier.threshold > 1 ? "s" : ""}
                  </p>
                </div>
                <div
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: tier.color }}
                />
              </div>
            ))}
          </div>
        </GlassCard>
      </ScrollReveal>

      {/* SDG Progress */}
      <ScrollReveal delay={0.2}>
        <GlassCard hover={false} padding="lg">
          <h3 className="text-lg font-semibold text-white font-outfit mb-4">
            SDG Progress
          </h3>
          <div className="space-y-4">
            {sdgGoals.map((goal) => {
              const pct = Math.round((goal.currentValue / goal.targetValue) * 100);
              return (
                <div key={goal.number}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-slate-300 flex items-center gap-2">
                      <span>{goal.icon}</span>
                      SDG {goal.number}
                    </span>
                    <span className="text-xs text-slate-400">{pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: goal.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </ScrollReveal>
    </div>
  );
}

"use client";

import { Trophy, Star, Package, TrendingUp, Users, Flame } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";
import { useDashboard } from "@/context/DashboardContext";

const metricConfigs = [
  {
    key: "totalItemsExchanged",
    label: "Items Exchanged",
    icon: Package,
    suffix: "",
    color: "text-emerald-400",
    bgColor: "from-emerald-500/20",
  },
  {
    key: "totalImpactScore",
    label: "Impact Score",
    icon: TrendingUp,
    suffix: " pts",
    color: "text-cyan-400",
    bgColor: "from-cyan-500/20",
  },
  {
    key: "certificatesIssued",
    label: "Certificates Issued",
    icon: Trophy,
    suffix: "",
    color: "text-amber-400",
    bgColor: "from-amber-500/20",
  },
  {
    key: "activeListings",
    label: "Active Listings",
    icon: Star,
    suffix: "",
    color: "text-violet-400",
    bgColor: "from-violet-500/20",
  },
  {
    key: "donorsCount",
    label: "Active Donors",
    icon: Users,
    suffix: "",
    color: "text-green-400",
    bgColor: "from-green-500/20",
  },
  {
    key: "streakDays",
    label: "Day Streak",
    icon: Flame,
    suffix: " days",
    color: "text-orange-400",
    bgColor: "from-orange-500/20",
  },
];

export function MetricsGrid() {
  const { metrics } = useDashboard();

  return (
    <StaggerContainer
      staggerDelay={0.06}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {metricConfigs.map((config) => {
        const Icon = config.icon;
        const value = metrics[config.key as keyof typeof metrics] as number;

        return (
          <StaggerItem key={config.key}>
            <GlassCard hover glow padding="md" className="relative overflow-hidden">
              {/* Background gradient */}
              <div
                className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${config.bgColor} to-transparent rounded-full blur-2xl opacity-50 -translate-y-8 translate-x-8`}
              />

              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${config.bgColor} to-transparent`}
                  >
                    <Icon className={`h-5 w-5 ${config.color}`} />
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-slate-500">
                    {config.label}
                  </span>
                </div>

                <div className={`text-3xl font-bold font-outfit ${config.color}`}>
                  <AnimatedCounter
                    target={value}
                    suffix={config.suffix}
                    duration={2500}
                  />
                </div>
              </div>
            </GlassCard>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}

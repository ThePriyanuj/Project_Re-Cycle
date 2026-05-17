"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Package, ExternalLink, Gift, IndianRupee } from "lucide-react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useDashboard } from "@/context/DashboardContext";
import { useAuth } from "@/context/AuthContext";
import { itemCategories } from "@/lib/mockData";

// ===== Status color map — hoisted to module scope (prevents focus loss) =====
const STATUS_COLORS: Record<string, string> = {
  PENDING:      "text-amber-400 border-amber-500/30 bg-amber-500/10",
  LISTED:       "text-blue-400 border-blue-500/30 bg-blue-500/10",
  UNDER_REVIEW: "text-amber-400 border-amber-500/30 bg-amber-500/10",
  VERIFIED:     "text-violet-400 border-violet-500/30 bg-violet-500/10",
  AVAILABLE:    "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  EXCHANGED:    "text-slate-400 border-slate-500/30 bg-slate-500/10",
};

// ===== Empty state — hoisted to module scope =====
function EmptyState() {
  return (
    <div className="h-full flex flex-col items-center justify-center py-10 text-center">
      <Package className="h-10 w-10 text-slate-700 mx-auto mb-3" />
      <p className="text-sm font-medium text-slate-400">No activity yet</p>
      <p className="text-xs text-slate-600 mt-1">Items you donate or sell will appear here</p>
      <Link
        href="/donate"
        className="mt-4 text-xs text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-2"
      >
        List your first item →
      </Link>
    </div>
  );
}

// ===== ExchangeTracker =====
export function ExchangeTracker() {
  const { exchanges, removeExchange } = useDashboard();
  const { user } = useAuth();

  // Agent 1: Filter strictly to current user's own listed items
  const myExchanges = user
    ? exchanges.filter((item) => item.donorId === user.id || item.donor === user.name)
    : [];

  return (
    <ScrollReveal>
      {/* Fixed-height wrapper so the scrollable list never overflows */}
      <div style={{ height: "500px" }} className="flex flex-col">
      <GlassCard hover={false} padding="lg" className="flex flex-col h-full">
        {/* Header — fixed, never scrolls */}
        <div className="flex items-center justify-between mb-5 flex-shrink-0">
          <div>
            <h3 className="text-lg font-semibold text-white font-outfit">My Activity</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {myExchanges.length} item{myExchanges.length !== 1 ? "s" : ""} listed by you
            </p>
          </div>
          <Link
            href="/donate"
            className="btn-shimmer flex items-center gap-2 rounded-xl bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-400 border border-blue-500/20 transition-all hover:bg-blue-500/20 flex-shrink-0"
          >
            <ExternalLink className="h-4 w-4" />
            <span className="hidden sm:inline">Donate Gear</span>
          </Link>
        </div>

        {/* Scrollable list — fixed height, overflow-y auto, text-wrap enforced */}
        <div
          className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-1"
          style={{ minHeight: 0 }}
        >
          <AnimatePresence mode="popLayout">
            {myExchanges.length === 0 ? (
              <EmptyState key="empty" />
            ) : (
              myExchanges.map((item) => {
                const category = itemCategories.find((c) => c.type === item.category);
                const statusStyle = STATUS_COLORS[item.status] ?? STATUS_COLORS.LISTED;
                const isSell = item.listingType === "sell";

                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, scale: 0.95 }}
                    transition={{ duration: 0.22 }}
                    className="group flex items-start gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] p-3 transition-all hover:bg-white/[0.04] hover:border-white/10"
                  >
                    <span className="text-lg flex-shrink-0 mt-0.5">{category?.icon ?? "📦"}</span>

                    <div className="flex-1 min-w-0 overflow-hidden">
                      {/* Title — wraps instead of bleeds */}
                      <p className="text-sm text-white font-medium break-words leading-snug line-clamp-2">
                        {item.title}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                        <span className="text-[10px] text-slate-600">{item.id}</span>
                        <span className="text-[10px] text-slate-700">·</span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${statusStyle}`}>
                          {item.status}
                        </span>
                        {isSell ? (
                          <span className="flex items-center text-[10px] font-semibold text-blue-400">
                            <IndianRupee className="h-2.5 w-2.5" />
                            {item.price}
                          </span>
                        ) : (
                          <span className="flex items-center gap-0.5 text-[10px] font-semibold text-emerald-400 uppercase">
                            <Gift className="h-2.5 w-2.5" />
                            Free
                          </span>
                        )}
                        {/* Impact score: 0 for sell listings as per scoring rule */}
                        <span className="text-[10px] text-slate-600">·</span>
                        <span className={`text-[10px] font-semibold ${item.impactScore > 0 ? "text-emerald-400" : "text-slate-500"}`}>
                          {item.impactScore > 0 ? `+${item.impactScore} pts` : "0 pts (sell)"}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => removeExchange(item.id)}
                      className="flex-shrink-0 opacity-0 group-hover:opacity-100 flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 transition-all hover:bg-red-500/10 hover:text-red-400"
                      aria-label={`Remove ${item.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </GlassCard>
      </div>
    </ScrollReveal>
  );
}

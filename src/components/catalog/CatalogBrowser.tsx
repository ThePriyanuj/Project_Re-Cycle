"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Tag, Search, X, Filter, Star, User, Calendar, Package, IndianRupee, Gift,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { AcquireModal } from "@/components/ui/AcquireModal";
import { StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";
import {
  catalogItems, itemCategories, departments, type ItemType, type ExchangeStatus, type ExchangeItem,
} from "@/lib/mockData";

// ===== Static lookup maps — hoisted outside component =====

const STATUS_LABELS: Record<ExchangeStatus, { label: string; color: string }> = {
  PENDING:      { label: "Pending",      color: "text-amber-400 bg-amber-500/10 border-amber-500/20"  },
  LISTED:       { label: "Listed",       color: "text-blue-400 bg-blue-500/10 border-blue-500/20"     },
  UNDER_REVIEW: { label: "Under Review", color: "text-amber-400 bg-amber-500/10 border-amber-500/20"  },
  VERIFIED:     { label: "Verified",     color: "text-violet-400 bg-violet-500/10 border-violet-500/20"},
  AVAILABLE:    { label: "Available",    color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"},
  EXCHANGED:    { label: "Exchanged",    color: "text-slate-400 bg-slate-500/10 border-slate-500/20"  },
};

const CONDITION_LABELS: Record<number, string> = {
  5: "Like New", 4: "Excellent", 3: "Good", 2: "Fair", 1: "Worn",
};

const SEARCH_INPUT_CLASS =
  "w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-10 py-3 text-sm text-white placeholder:text-slate-600 focus:border-blue-500/40 focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition-colors";

// ===== CatalogBrowser =====
export function CatalogBrowser() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ItemType | "all">("all");
  const [selectedDept, setSelectedDept] = useState<string>("all");
  const [showAvailableOnly, setShowAvailableOnly] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [acquireItem, setAcquireItem] = useState<ExchangeItem | null>(null);

  const handleAcquireClose = useCallback(() => setAcquireItem(null), []);

  const filteredItems = useMemo(() => {
    let items = [...catalogItems];
    if (showAvailableOnly) items = items.filter((i) => i.status === "AVAILABLE");
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.department.toLowerCase().includes(q) ||
          item.donor.toLowerCase().includes(q) ||
          item.assetTag?.toLowerCase().includes(q)
      );
    }
    if (selectedCategory !== "all") items = items.filter((item) => item.category === selectedCategory);
    if (selectedDept !== "all") items = items.filter((item) => item.department === selectedDept);
    return items;
  }, [searchQuery, selectedCategory, selectedDept, showAvailableOnly]);

  return (
    <>
      {/* Acquire Modal — rendered at root of CatalogBrowser, not inside map */}
      <AcquireModal item={acquireItem} onClose={handleAcquireClose} />

      <div className="space-y-6">
        {/* Search & Filters */}
        <GlassCard hover={false} padding="md">
          <div className="flex flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, department, donor, or asset tag..."
                className={SEARCH_INPUT_CLASS}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 text-slate-500 flex-shrink-0" />
              <button
                onClick={() => setSelectedCategory("all")}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  selectedCategory === "all"
                    ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                    : "bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10"
                }`}
              >
                All Categories
              </button>
              {itemCategories.map((cat) => (
                <button
                  key={cat.type}
                  onClick={() => setSelectedCategory(cat.type === selectedCategory ? "all" : cat.type)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    selectedCategory === cat.type
                      ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                      : "bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10"
                  }`}
                >
                  {cat.icon} {cat.label.split(" ")[0]}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Dept:</span>
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white focus:border-blue-500/30 focus:outline-none appearance-none transition-colors"
                >
                  <option value="all" className="bg-[#080c14]">All Departments</option>
                  {departments.map((d) => (
                    <option key={d} value={d} className="bg-[#080c14]">{d}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => setShowAvailableOnly(!showAvailableOnly)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  showAvailableOnly
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : "bg-white/5 text-slate-400 border border-white/10"
                }`}
              >
                {showAvailableOnly ? "✓ Available Only" : "Show All Statuses"}
              </button>
            </div>
          </div>
        </GlassCard>

        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">
            Showing <span className="text-white font-medium">{filteredItems.length}</span> items
          </span>
          {(selectedCategory !== "all" || selectedDept !== "all") && (
            <button
              onClick={() => { setSelectedCategory("all"); setSelectedDept("all"); }}
              className="text-blue-400 hover:text-blue-300 text-xs transition-colors"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Item cards */}
        <StaggerContainer staggerDelay={0.04} className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const cat = itemCategories.find((c) => c.type === item.category);
              const status = STATUS_LABELS[item.status];
              const isExpanded = expandedId === item.id;

              return (
                <StaggerItem key={item.id}>
                  <motion.div layout>
                    <GlassCard hover padding="md" className="cursor-pointer">
                      <div onClick={() => setExpandedId(isExpanded ? null : item.id)}>
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.06] text-2xl">
                            {cat?.icon || "📦"}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <h3 className="text-base font-semibold text-white font-outfit truncate">
                                  {item.title}
                                </h3>
                                <p className="text-sm text-slate-400 mt-0.5">
                                  {cat?.label} · {item.department}
                                </p>
                              </div>
                              <div className="flex-shrink-0 flex flex-col items-end gap-1">
                                <span className={`text-[10px] font-bold px-2 py-1 rounded-lg border ${status.color}`}>
                                  {status.label}
                                </span>
                                {item.listingType === "sell" && item.price ? (
                                  <span className="flex items-center text-xs font-bold text-blue-400">
                                    <IndianRupee className="h-2.5 w-2.5" />{item.price}
                                  </span>
                                ) : (
                                  <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 uppercase tracking-wide">
                                    <Gift className="h-2.5 w-2.5" />Free
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-500">
                              {item.assetTag && (
                                <span className="flex items-center gap-1"><Tag className="h-3 w-3" />{item.assetTag}</span>
                              )}
                              <span className="flex items-center gap-1">
                                <Star className="h-3 w-3" />{CONDITION_LABELS[item.condition]} ({item.condition}/5)
                              </span>
                              <span className="flex items-center gap-1"><User className="h-3 w-3" />{item.donor}</span>
                              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{item.date}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Expanded detail with Acquire button */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-4">
                              <div className="text-sm text-slate-300">
                                <span className="text-emerald-400 font-bold">+{item.impactScore} pts</span>
                                <span className="text-slate-500 ml-2">impact score for acquirer</span>
                              </div>
                              {item.status === "AVAILABLE" && (
                                <button
                                  onClick={(e) => { e.stopPropagation(); setAcquireItem(item); }}
                                  className={`btn-shimmer inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all hover:scale-[1.02] ${
                                    item.listingType === "sell"
                                      ? "bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20"
                                      : "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20"
                                  }`}
                                >
                                  {item.listingType === "sell" ? "Proceed to Buy" : "Request Item"}
                                </button>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </GlassCard>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </AnimatePresence>

          {filteredItems.length === 0 && (
            <div className="py-16 text-center">
              <Package className="h-12 w-12 text-slate-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-400">No items found</h3>
              <p className="text-sm text-slate-500 mt-1">Try adjusting your search or filters</p>
            </div>
          )}
        </StaggerContainer>
      </div>
    </>
  );
}

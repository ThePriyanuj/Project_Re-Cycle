"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Package, Shield, Tag, User, AlertTriangle, IndianRupee, MessageSquare, Inbox } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";
import { useDashboard } from "@/context/DashboardContext";
import { useAuth } from "@/context/AuthContext";
import { itemCategories } from "@/lib/mockData";

// ===== Admin card component — hoisted outside AdminDashboardPage =====
// This is critical: if defined inside the render function, React creates a new
// component type on every state update, destroying the DOM node (including focus).

interface PendingItemCardProps {
  item: ReturnType<typeof useDashboard>["exchanges"][number];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

function PendingItemCard({ item, onApprove, onReject }: PendingItemCardProps) {
  const cat = itemCategories.find((c) => c.type === item.category);

  return (
    <GlassCard
      hover={false}
      padding="md"
      className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-white/5 ${
        item.highPriceWarning ? "border-amber-500/30" : ""
      }`}
    >
      <div className="flex items-start gap-4 flex-1 min-w-0">
        <div className="flex-shrink-0 flex h-14 w-14 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.06] text-3xl">
          {cat?.icon || "📦"}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-white font-outfit flex flex-wrap gap-2 items-center">
            <span className="truncate">{item.title}</span>
            <span className="px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-amber-400 text-[10px] font-bold tracking-wider flex-shrink-0">
              PENDING REVIEW
            </span>
            {item.highPriceWarning && (
              <span className="warning-pulse flex-shrink-0 flex items-center gap-1 px-2 py-0.5 rounded border border-red-500/40 bg-red-500/10 text-red-400 text-[10px] font-bold tracking-wider">
                <AlertTriangle className="h-2.5 w-2.5" />
                HIGH PRICE
              </span>
            )}
          </h3>
          <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Tag className="h-3 w-3" /> {cat?.label}
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1">
              <User className="h-3 w-3" /> {item.donor} ({item.department})
            </span>
            <span className="text-slate-600">•</span>
            <span>Condition: {item.condition}/5</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400 font-medium">+{item.impactScore} pts</span>
            {item.listingType === "sell" && item.price && (
              <>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-0.5 text-blue-400 font-semibold">
                  <IndianRupee className="h-3 w-3" />
                  {item.price}
                  {item.highPriceWarning && (
                    <span className="ml-1 text-amber-400 text-[10px]">
                      (est. ₹{itemCategories.find((c) => c.type === item.category)?.marketValueEstimate})
                    </span>
                  )}
                </span>
              </>
            )}
            {item.listingType === "free" && (
              <>
                <span className="text-slate-600">•</span>
                <span className="text-emerald-400 text-[10px] font-semibold uppercase tracking-wider">Free Donation</span>
              </>
            )}
          </div>
          {item.description && (
            <p className="mt-1.5 text-xs text-slate-500 line-clamp-1">{item.description}</p>
          )}
          {item.highPriceWarning && (
            <div className="mt-2 flex items-center gap-2 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-1.5">
              <AlertTriangle className="h-3.5 w-3.5 flex-shrink-0" />
              Price (₹{item.price}) exceeds 60% of market estimate (₹
              {itemCategories.find((c) => c.type === item.category)?.marketValueEstimate}).
              Manual approval required.
            </div>
          )}
        </div>
      </div>

      <div className="w-full sm:w-auto flex-shrink-0 flex gap-3">
        <button
          onClick={() => onReject(item.id)}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 text-sm font-semibold transition-all hover:bg-red-500/20 hover:scale-[1.02]"
        >
          <XCircle className="h-4 w-4" /> Reject
        </button>
        <button
          onClick={() => onApprove(item.id)}
          className={`btn-shimmer flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-white text-sm font-semibold shadow-lg transition-all hover:scale-[1.02] ${
            item.highPriceWarning
              ? "bg-amber-500 shadow-amber-500/20 hover:bg-amber-600"
              : "bg-emerald-500 shadow-emerald-500/20 hover:bg-emerald-600"
          }`}
        >
          <CheckCircle className="h-4 w-4" />
          {item.highPriceWarning ? "Override & Approve" : "Approve"}
        </button>
      </div>
    </GlassCard>
  );
}

// ===== Main Page =====
export default function AdminDashboardPage() {
  const { user, role } = useAuth();
  const { exchanges, approveItem, rejectItem, acquisitionRequests, approveAcquisition, rejectAcquisition } = useDashboard();
  const router = useRouter();

  useEffect(() => {
    if (role !== "admin") {
      router.push("/login");
    }
  }, [role, router]);

  if (role !== "admin") return null;

  const pendingItems = exchanges.filter(
    (item) => item.status === "PENDING" || item.status === "UNDER_REVIEW"
  );
  const highPriceCount = pendingItems.filter((i) => i.highPriceWarning).length;
  const approvedCount = exchanges.filter(
    (item) => item.status === "AVAILABLE" || item.status === "EXCHANGED"
  ).length;

  return (
    <div className="relative min-h-screen pt-24 pb-20">
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#080c14]" />
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Shield className="h-6 w-6 text-emerald-400" />
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
                  MSSC VERIFICATION PORTAL
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white font-outfit">
                Coordinator Dashboard
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Welcome back, <span className="text-white font-medium">{user?.name}</span>. You have{" "}
                <span className="text-amber-400 font-semibold">{pendingItems.length}</span> items
                awaiting review
                {highPriceCount > 0 && (
                  <span className="text-red-400 ml-1">
                    ({highPriceCount} high-price{highPriceCount > 1 ? "s" : ""})
                  </span>
                )}
                .
              </p>
            </div>

            <div className="flex gap-3">
              {highPriceCount > 0 && (
                <GlassCard hover={false} padding="sm" className="px-5 py-3.5 flex flex-col items-center border-red-500/20 bg-red-500/[0.04]">
                  <span className="text-2xl font-bold text-red-400 font-outfit">{highPriceCount}</span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider">Price Alert</span>
                </GlassCard>
              )}
              <GlassCard hover={false} padding="sm" className="px-5 py-3.5 flex flex-col items-center border-amber-500/20 bg-amber-500/[0.02]">
                <span className="text-2xl font-bold text-amber-400 font-outfit">{pendingItems.length}</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">Pending</span>
              </GlassCard>
              <GlassCard hover={false} padding="sm" className="px-5 py-3.5 flex flex-col items-center border-emerald-500/20 bg-emerald-500/[0.02]">
                <span className="text-2xl font-bold text-emerald-400 font-outfit">{approvedCount}</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">Verified</span>
              </GlassCard>
            </div>
          </div>
        </ScrollReveal>

        <StaggerContainer className="space-y-4">
          <AnimatePresence mode="popLayout">
            {pendingItems.map((item) => (
              <StaggerItem key={item.id}>
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
                >
                  <PendingItemCard
                    item={item}
                    onApprove={approveItem}
                    onReject={rejectItem}
                  />
                </motion.div>
              </StaggerItem>
            ))}
          </AnimatePresence>

          {pendingItems.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center"
            >
              <Package className="h-16 w-16 text-slate-700 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-slate-300 font-outfit">Inbox Zero</h3>
              <p className="text-slate-500 mt-2">No items pending verification.</p>
            </motion.div>
          )}
        </StaggerContainer>
        {/* Acquisition Request Queue */}
        {acquisitionRequests.length > 0 && (
          <div className="mt-12">
            <ScrollReveal>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20">
                  <MessageSquare className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white font-outfit">Acquisition Requests</h2>
                  <p className="text-xs text-slate-500">
                    {acquisitionRequests.filter((r) => r.status === "PENDING").length} pending review
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <div className="space-y-4">
              {acquisitionRequests.map((req) => (
                <GlassCard key={req.id} hover={false} padding="md" className="border-white/5">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-white">{req.requestorName}</span>
                        <span className="text-slate-600">·</span>
                        <span className="text-xs text-slate-400">requested: {req.itemTitle}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                          req.status === "PENDING" ? "text-amber-400 border-amber-500/30 bg-amber-500/10" :
                          req.status === "APPROVED" ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" :
                          "text-red-400 border-red-500/30 bg-red-500/10"
                        }`}>{req.status}</span>
                      </div>
                      <div className="flex items-start gap-2 mt-2 rounded-lg border border-white/5 bg-white/[0.02] p-3">
                        <Inbox className="h-3.5 w-3.5 text-slate-500 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-slate-300 leading-relaxed">
                          <span className="text-slate-500 mr-1">Reason:</span>
                          {req.reason}
                        </p>
                      </div>
                      <p className="text-[10px] text-slate-600 mt-1.5">Submitted: {req.date}</p>
                    </div>
                    {req.status === "PENDING" && (
                      <div className="flex gap-3 flex-shrink-0">
                        <button
                          onClick={() => rejectAcquisition(req.id)}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 text-xs font-semibold transition-all hover:bg-red-500/20"
                        >
                          <XCircle className="h-3.5 w-3.5" /> Decline
                        </button>
                        <button
                          onClick={() => approveAcquisition(req.id)}
                          className="btn-shimmer flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 text-white text-xs font-semibold transition-all hover:bg-emerald-600"
                        >
                          <CheckCircle className="h-3.5 w-3.5" /> Allocate
                        </button>
                      </div>
                    )}
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

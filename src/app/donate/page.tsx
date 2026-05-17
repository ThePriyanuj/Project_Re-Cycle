"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { UploadCloud, CheckCircle2, ArrowRight, Gift, Tag, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { useDashboard } from "@/context/DashboardContext";
import { useAuth } from "@/context/AuthContext";
import {
  itemCategories,
  departments,
  type ItemType,
  type ListingType,
  calculateImpactScore,
  checkHighPrice,
} from "@/lib/mockData";

// ===== Form field class — stable string defined outside component =====
const INPUT_CLASS =
  "w-full rounded-xl border border-white/10 bg-[#080c14]/60 px-4 py-3.5 text-white placeholder:text-slate-600 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/40 transition-colors";

const SELECT_CLASS =
  "w-full rounded-xl border border-white/10 bg-[#080c14]/60 px-4 py-3.5 text-white focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/40 transition-colors appearance-none";

// ===== Success Screen — defined at module level so it's never re-created =====
function SuccessScreen({ score }: { score: number }) {
  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center px-4">
      <GlassCard hover={false} padding="xl" className="text-center max-w-md w-full">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <CheckCircle2 className="h-20 w-20 text-emerald-400 mx-auto mb-6" />
        </motion.div>
        <h2 className="text-3xl font-bold text-white font-outfit mb-2">Item Submitted!</h2>
        <p className="text-slate-400 max-w-sm mx-auto">
          Your item is now <span className="text-amber-400 font-semibold">PENDING</span> verification
          by MSSC. You&apos;ve earned{" "}
          <span className="text-emerald-400 font-bold">+{score} impact points!</span>
        </p>
      </GlassCard>
    </div>
  );
}

// ===== Impact Sidebar — defined at module level =====
interface ImpactSidebarProps {
  score: number;
  category: ItemType;
  condition: string;
  listingType: ListingType;
  price: string;
  isHighPrice: boolean;
}

function ImpactSidebar({ score, category, condition, listingType, price, isHighPrice }: ImpactSidebarProps) {
  const cat = itemCategories.find((c) => c.type === category);

  return (
    <GlassCard hover={false} padding="lg" className="border-blue-500/20 bg-blue-500/[0.02]">
      <h3 className="text-lg font-bold text-white font-outfit mb-4">
        Sustainability Impact Preview
      </h3>
      <div className="space-y-6">
        <div className="text-center p-6 rounded-xl border border-white/5 bg-[#080c14]/60">
          <div className="text-5xl font-bold font-outfit text-emerald-400 mb-2">+{score}</div>
          <div className="text-sm text-slate-400 uppercase tracking-widest font-semibold">
            Impact Points
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center text-slate-300">
            <span>Base Points</span>
            <span className="font-medium">{cat?.basePoints || 0} pts</span>
          </div>
          <div className="flex justify-between items-center text-slate-300">
            <span>Condition Bonus</span>
            <span className="font-medium text-emerald-400">
              {parseInt(condition) >= 4 ? "+5 pts" : "0 pts"}
            </span>
          </div>
          <div className="flex justify-between items-center text-slate-300">
            <span>Donor Multiplier</span>
            <span className="font-medium text-emerald-400">1.2×</span>
          </div>

          {listingType === "sell" && price && (
            <>
              <div className="border-t border-white/5 pt-3 flex justify-between items-center text-slate-300">
                <span>Listed Price</span>
                <span className="font-bold text-white">₹{price}</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Market Est.</span>
                <span className="font-medium text-slate-400">₹{cat?.marketValueEstimate}</span>
              </div>
            </>
          )}
        </div>

        {/* High-price warning */}
        <AnimatePresence>
          {isHighPrice && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="warning-pulse flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3"
            >
              <AlertTriangle className="h-4 w-4 text-amber-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-amber-300 leading-relaxed">
                <span className="font-bold block mb-0.5">High Price Warning</span>
                Your price exceeds 60% of estimated market value. The MSSC Coordinator must manually
                approve this before it goes live.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pt-2 border-t border-white/5">
          <p className="text-xs text-slate-500 leading-relaxed">
            Supporting SDG 12 (Responsible Consumption) and SDG 4 (Quality Education) at AEC.
          </p>
        </div>
      </div>
    </GlassCard>
  );
}

// ===== Main Page =====
export default function DonatePage() {
  const router = useRouter();
  const { addExchange } = useDashboard();
  const { role, user } = useAuth();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ItemType>("books");
  const [condition, setCondition] = useState("4");
  const [department, setDepartment] = useState("CSE");
  const [description, setDescription] = useState("");
  const [listingType, setListingType] = useState<ListingType>("free");
  const [price, setPrice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Redirect guest to login
  useEffect(() => {
    if (role === "guest") {
      router.push("/login");
    }
  }, [role, router]);

  const previewScore = useMemo(
    () => calculateImpactScore(category, parseInt(condition), "donor"),
    [category, condition]
  );

  const isHighPrice = useMemo(() => {
    if (listingType !== "sell" || !price) return false;
    const p = parseFloat(price);
    return !isNaN(p) && checkHighPrice(category, p);
  }, [listingType, price, category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      addExchange({
        title,
        category,
        condition: parseInt(condition),
        department,
        listingType,
        price: listingType === "sell" ? parseFloat(price) || 0 : 0,
        description,
        donorId: user?.id ?? "anonymous",
        donorName: user?.name ?? "AEC Student",
      });
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => router.push("/dashboard"), 2000);
    }, 800);
  };

  if (role === "guest") return null;

  if (isSuccess) {
    return <SuccessScreen score={previewScore} />;
  }

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#080c14]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="mb-10 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-blue-400 mb-3">
            Secure Exchange Loop
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-outfit">
            Donate or Sell Gear
          </h1>
          <p className="mt-4 text-base text-slate-400 max-w-2xl mx-auto">
            Pass down your textbooks, tools, and electronics. Earn reputation, get certified, and
            close the circular loop.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ===== Main Form ===== */}
          <div className="lg:col-span-2">
            <GlassCard hover={false} padding="lg">
              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Listing Type Toggle */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-3">
                    Listing Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setListingType("free")}
                      className={`flex items-center justify-center gap-2 rounded-xl border py-3.5 text-sm font-semibold transition-all ${
                        listingType === "free"
                          ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400 shadow-lg shadow-emerald-500/10"
                          : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <Gift className="h-4 w-4" />
                      Free Donation
                    </button>
                    <button
                      type="button"
                      onClick={() => setListingType("sell")}
                      className={`flex items-center justify-center gap-2 rounded-xl border py-3.5 text-sm font-semibold transition-all ${
                        listingType === "sell"
                          ? "border-blue-500/50 bg-blue-500/10 text-blue-400 shadow-lg shadow-blue-500/10"
                          : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <Tag className="h-4 w-4" />
                      Sell at Fair Price
                    </button>
                  </div>
                </div>

                {/* Price field — only shown when selling */}
                <AnimatePresence>
                  {listingType === "sell" && (
                    <motion.div
                      key="price-field"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pt-1">
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Selling Price (₹) <span className="text-xs text-slate-500">— must be fair &amp; reasonable</span>
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">₹</span>
                          <input
                            type="number"
                            min="1"
                            step="1"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="e.g. 150"
                            className={`${INPUT_CLASS} pl-8`}
                          />
                        </div>
                        {isHighPrice && (
                          <p className="mt-2 text-xs text-amber-400 flex items-center gap-1.5">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            Price exceeds 60% of market value — MSSC approval required
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Item Title */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Item Title</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Data Structures & Algorithms — Cormen"
                    className={INPUT_CLASS}
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Item Description
                  </label>
                  <textarea
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the item's condition, edition details, any wear..."
                    rows={3}
                    className={`${INPUT_CLASS} resize-none custom-scrollbar`}
                  />
                </div>

                {/* Category & Condition */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as ItemType)}
                      className={SELECT_CLASS}
                    >
                      {itemCategories.map((c) => (
                        <option key={c.type} value={c.type} className="bg-[#080c14] text-white">
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Condition</label>
                    <select
                      value={condition}
                      onChange={(e) => setCondition(e.target.value)}
                      className={SELECT_CLASS}
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n} className="bg-[#080c14] text-white">
                          {n}/5 —{" "}
                          {n >= 4 ? "Excellent" : n === 3 ? "Good" : n === 2 ? "Fair" : "Worn"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Department */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Your Department
                  </label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className={SELECT_CLASS}
                  >
                    {departments.map((d) => (
                      <option key={d} value={d} className="bg-[#080c14] text-white">
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Upload area */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Upload Photo <span className="text-xs text-slate-500">(Optional)</span>
                  </label>
                  <div className="flex justify-center rounded-xl border-2 border-dashed border-white/10 bg-[#080c14]/30 px-6 py-8 hover:bg-white/[0.02] hover:border-white/20 transition-all cursor-pointer">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <div className="h-12 w-12 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                        <UploadCloud className="h-6 w-6 text-blue-400" />
                      </div>
                      <p className="text-sm text-slate-400">
                        <span className="text-blue-400 font-medium">Click to upload</span> or drag &amp; drop
                      </p>
                      <p className="text-xs text-slate-500">PNG, JPG, WEBP up to 5MB</p>
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-shimmer group relative w-full flex items-center justify-center gap-2 py-4 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 focus:outline-none disabled:opacity-70 transition-all hover:scale-[1.01]"
                  >
                    {isSubmitting ? "Submitting..." : "List Item for Verification"}
                    {!isSubmitting && (
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    )}
                  </button>
                </div>
              </form>
            </GlassCard>
          </div>

          {/* ===== Impact Sidebar ===== */}
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              <ImpactSidebar
                score={previewScore}
                category={category}
                condition={condition}
                listingType={listingType}
                price={price}
                isHighPrice={isHighPrice}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Clock, SendHorizonal, ShoppingBag, Gift, Loader2, CheckCircle2 } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { useAuth } from "@/context/AuthContext";
import { msscCentre, type ExchangeItem } from "@/lib/mockData";

// ===== Stable constants — hoisted to module scope =====
const TEXTAREA_CLASS =
  "w-full rounded-xl border border-white/10 bg-[#080c14]/70 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/40 transition-colors resize-none custom-scrollbar";

// ===== Buy summary — hoisted to module scope =====
interface BuySummaryProps {
  item: ExchangeItem;
  onClose: () => void;
}

function BuySummary({ item, onClose }: BuySummaryProps) {
  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
        <p className="text-xs uppercase tracking-widest text-blue-400 font-semibold mb-2">Purchase Summary</p>
        <p className="text-base font-semibold text-white leading-snug">{item.title}</p>
        <p className="text-xs text-slate-400 mt-1">{item.category} · Condition {item.condition}/5</p>
        <div className="mt-3 text-2xl font-bold text-blue-400 font-outfit">
          ₹{item.price}
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-semibold text-white">Collection Instructions</p>
        <div className="flex items-start gap-3 text-sm text-slate-300">
          <MapPin className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
          <div>
            <span className="font-medium text-white">{msscCentre.location}</span>
            <p className="text-xs text-slate-500 mt-0.5">{msscCentre.institution}</p>
          </div>
        </div>
        <div className="flex items-start gap-3 text-sm text-slate-300">
          <Clock className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
          <span>{msscCentre.hours}</span>
        </div>
      </div>

      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-xs text-slate-400 leading-relaxed">
        Bring your <span className="text-white font-medium">AEC ID card</span> and show this screen to the MSSC coordinator.
        Payment is collected in person at the centre.
      </div>

      <button
        onClick={onClose}
        className="btn-shimmer w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg shadow-blue-500/20 hover:scale-[1.02] transition-all"
      >
        <ShoppingBag className="h-4 w-4" />
        Understood — I{"'"}ll collect in person
      </button>
    </div>
  );
}

// ===== Donation reason form — hoisted to module scope =====
interface DonationReasonFormProps {
  item: ExchangeItem;
  onSubmit: (reason: string) => void;
  isSubmitting: boolean;
  isSuccess: boolean;
}

function DonationReasonForm({ item, onSubmit, isSubmitting, isSuccess }: DonationReasonFormProps) {
  // useRef prevents re-creation of input state on parent re-renders
  const reasonRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const val = reasonRef.current?.value ?? "";
    if (!val.trim()) return;
    onSubmit(val.trim());
  }, [onSubmit]);

  if (isSuccess) {
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex flex-col items-center justify-center py-10 text-center"
      >
        <CheckCircle2 className="h-14 w-14 text-emerald-400 mb-4" />
        <h3 className="text-lg font-bold text-white font-outfit">Request Submitted!</h3>
        <p className="text-sm text-slate-400 mt-2 max-w-xs">
          Your reason for need has been sent to the MSSC Coordinator for review. You{"'"}ll be notified when approved.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
        <p className="text-xs uppercase tracking-widest text-emerald-400 font-semibold mb-1">
          Free Donation — Merit Review
        </p>
        <p className="text-sm font-semibold text-white leading-snug">{item.title}</p>
        <p className="text-xs text-slate-400 mt-0.5">Condition {item.condition}/5 · {item.category}</p>
      </div>

      <div>
        <label htmlFor="acquire-reason" className="block text-sm font-medium text-slate-300 mb-2">
          Why do you need this resource? <span className="text-red-400">*</span>
        </label>
        <textarea
          id="acquire-reason"
          ref={reasonRef}
          required
          rows={4}
          placeholder="Describe your academic need, current semester, and how this item will support your studies..."
          className={TEXTAREA_CLASS}
        />
        <p className="text-xs text-slate-600 mt-1.5">
          Your response is reviewed by the MSSC Coordinator to ensure the resource reaches the student with the most genuine need.
        </p>
      </div>

      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-xs text-slate-400 leading-relaxed">
        If approved, collect at{" "}
        <span className="text-white font-medium">{msscCentre.location}</span>{" "}
        during {msscCentre.hours}.
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-shimmer w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-500 shadow-lg shadow-emerald-500/20 hover:scale-[1.02] transition-all disabled:opacity-70"
      >
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            <SendHorizonal className="h-4 w-4" />
            Submit Request to MSSC
          </>
        )}
      </button>
    </form>
  );
}

// ===== Main AcquireModal =====
interface AcquireModalProps {
  item: ExchangeItem | null;
  onClose: () => void;
}

export function AcquireModal({ item, onClose }: AcquireModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { submitAcquisitionRequest } = useDashboard();
  const { user } = useAuth();

  const handleDonationSubmit = useCallback(
    (reason: string) => {
      if (!item || !user) return;
      setIsSubmitting(true);
      setTimeout(() => {
        submitAcquisitionRequest(item.id, item.title, user.id, user.name, reason);
        setIsSubmitting(false);
        setIsSuccess(true);
        setTimeout(onClose, 2500);
      }, 700);
    },
    [item, user, submitAcquisitionRequest, onClose]
  );

  return (
    <AnimatePresence>
      {item && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="fixed inset-x-4 top-[10vh] z-50 mx-auto max-w-md rounded-2xl border border-white/10 bg-[#0c111d] p-6 shadow-2xl"
            style={{ maxHeight: "80vh", overflowY: "auto" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                {item.listingType === "sell" ? (
                  <ShoppingBag className="h-5 w-5 text-blue-400" />
                ) : (
                  <Gift className="h-5 w-5 text-emerald-400" />
                )}
                <h2 className="text-lg font-bold text-white font-outfit">
                  {item.listingType === "sell" ? "Proceed to Buy" : "Request this Item"}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-all"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            {item.listingType === "sell" ? (
              <BuySummary item={item} onClose={onClose} />
            ) : (
              <DonationReasonForm
                item={item}
                onSubmit={handleDonationSubmit}
                isSubmitting={isSubmitting}
                isSuccess={isSuccess}
              />
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

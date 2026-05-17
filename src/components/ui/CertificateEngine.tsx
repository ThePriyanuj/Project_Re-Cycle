"use client";

import { useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Award, Star, Trophy } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { certificationTiers } from "@/lib/mockData";
import { useAuth } from "@/context/AuthContext";

// ===== Tier definitions (hoisted — never recreated) =====
interface TierConfig {
  name: string;
  title: string;
  threshold: number;
  icon: string;
  /** Tailwind gradient */
  gradient: string;
  /** CSS glow shadow */
  glow: string;
  /** Border color */
  border: string;
  /** Canvas background gradient stops */
  canvasColors: [string, string, string];
  /** Text color on canvas */
  canvasTextColor: string;
  /** Accent bar color */
  accentColor: string;
}

const TIER_CONFIGS: TierConfig[] = [
  {
    name: "standard",
    title: "The Contributor",
    threshold: 1,
    icon: "🌱",
    gradient: "from-blue-600 via-cyan-500 to-emerald-500",
    glow: "shadow-[0_0_40px_rgba(96,165,250,0.25)]",
    border: "border-blue-500/40",
    canvasColors: ["#0a1628", "#0d2a4a", "#0f3d57"],
    canvasTextColor: "#93c5fd",
    accentColor: "#60a5fa",
  },
  {
    name: "silver",
    title: "The Leader",
    threshold: 10,
    icon: "🥈",
    gradient: "from-slate-400 via-slate-300 to-slate-500",
    glow: "shadow-[0_0_40px_rgba(148,163,184,0.25)]",
    border: "border-slate-400/40",
    canvasColors: ["#0f1117", "#1a1f2e", "#242935"],
    canvasTextColor: "#cbd5e1",
    accentColor: "#94a3b8",
  },
  {
    name: "golden",
    title: "The Resource Steward",
    threshold: 25,
    icon: "🏆",
    gradient: "from-amber-600 via-yellow-400 to-amber-500",
    glow: "shadow-[0_0_60px_rgba(245,158,11,0.35)]",
    border: "border-amber-400/40",
    canvasColors: ["#150d00", "#261500", "#3d2000"],
    canvasTextColor: "#fcd34d",
    accentColor: "#f59e0b",
  },
];

// ===== Determine which tier a user has earned =====
function getEarnedTier(exchangeCount: number): TierConfig | null {
  // Return the highest tier the user qualifies for
  for (let i = TIER_CONFIGS.length - 1; i >= 0; i--) {
    if (exchangeCount >= TIER_CONFIGS[i].threshold) {
      return TIER_CONFIGS[i];
    }
  }
  return null;
}

// ===== Canvas certificate generator =====
function drawCertificate(
  canvas: HTMLCanvasElement,
  userName: string,
  tier: TierConfig,
  date: string
) {
  const W = 1200;
  const H = 800;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, tier.canvasColors[0]);
  bg.addColorStop(0.5, tier.canvasColors[1]);
  bg.addColorStop(1, tier.canvasColors[2]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Outer border frame
  ctx.strokeStyle = tier.accentColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  // Inner subtle border
  ctx.strokeStyle = tier.accentColor + "44";
  ctx.lineWidth = 1;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  // Top accent bar
  const bar = ctx.createLinearGradient(0, 0, W, 0);
  bar.addColorStop(0, "transparent");
  bar.addColorStop(0.2, tier.accentColor);
  bar.addColorStop(0.8, tier.accentColor);
  bar.addColorStop(1, "transparent");
  ctx.fillStyle = bar;
  ctx.fillRect(0, 56, W, 4);

  // Institution name
  ctx.fillStyle = tier.canvasTextColor + "99";
  ctx.font = "bold 18px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("ASSAM ENGINEERING COLLEGE — MSSC", W / 2, 110);

  // "CERTIFICATE OF ACHIEVEMENT"
  ctx.fillStyle = tier.canvasTextColor;
  ctx.font = "bold 44px Arial, sans-serif";
  ctx.letterSpacing = "6px";
  ctx.fillText("CERTIFICATE OF ACHIEVEMENT", W / 2, 200);

  // Tier icon area
  ctx.font = "80px Arial";
  ctx.textAlign = "center";
  ctx.fillText(tier.icon, W / 2, 310);

  // "This is awarded to"
  ctx.fillStyle = tier.canvasTextColor + "bb";
  ctx.font = "22px Arial, sans-serif";
  ctx.fillText("This certificate is proudly awarded to", W / 2, 380);

  // User name
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 60px Arial, sans-serif";
  ctx.fillText(userName, W / 2, 460);

  // Divider line
  ctx.strokeStyle = tier.accentColor + "66";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 200, 490);
  ctx.lineTo(W / 2 + 200, 490);
  ctx.stroke();

  // Tier title
  ctx.fillStyle = tier.accentColor;
  ctx.font = "bold 32px Arial, sans-serif";
  ctx.fillText(`"${tier.title}"`, W / 2, 545);

  // Achievement description
  ctx.fillStyle = tier.canvasTextColor + "99";
  ctx.font = "18px Arial, sans-serif";
  ctx.fillText(
    "For outstanding contributions to the AEC Circular Economy Platform",
    W / 2, 595
  );
  ctx.fillText("and demonstrating leadership in sustainable resource management.", W / 2, 620);

  // Date and Project name
  ctx.fillStyle = tier.canvasTextColor + "66";
  ctx.font = "14px Arial, sans-serif";
  ctx.fillText(`Issued on ${date} · Project Re:Cycle, Millennium Fellowship 2026`, W / 2, 680);

  // Bottom accent bar
  ctx.fillStyle = bar;
  ctx.fillRect(0, H - 60, W, 4);

  // MSSC seal text
  ctx.fillStyle = tier.canvasTextColor + "55";
  ctx.font = "12px Arial, sans-serif";
  ctx.fillText("MSSC · AEC · Multi-Skilling and Sustainability Centre · Guwahati, Assam", W / 2, H - 30);
}

// ===== Certificate Card (hoisted to module scope) =====
interface CertificateCardProps {
  tier: TierConfig;
  userName: string;
  exchangeCount: number;
}

function CertificateCard({ tier, userName, exchangeCount }: CertificateCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleDownload = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const today = new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    drawCertificate(canvas, userName, tier, today);

    const link = document.createElement("a");
    link.download = `${tier.name}-certificate-${userName.replace(/\s+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png", 1.0);
    link.click();
  }, [tier, userName]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      <GlassCard
        hover={false}
        padding="lg"
        className={`relative overflow-hidden ${tier.border} ${tier.glow}`}
      >
        {/* Animated background shimmer */}
        <div className={`absolute inset-0 bg-gradient-to-br ${tier.gradient} opacity-5`} />
        <div
          className={`absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br ${tier.gradient} opacity-10 rounded-full blur-3xl`}
        />

        <div className="relative z-10">
          {/* Header row */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">{tier.icon}</span>
                <span className={`text-xs font-bold uppercase tracking-[0.2em] bg-gradient-to-r ${tier.gradient} bg-clip-text text-transparent`}>
                  {tier.name} TIER
                </span>
              </div>
              <h3 className="text-xl font-bold text-white font-outfit">
                {tier.title}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Awarded for completing {exchangeCount} exchange{exchangeCount !== 1 ? "s" : ""}
              </p>
            </div>
            <Award className={`h-8 w-8 flex-shrink-0 opacity-60 ${
              tier.name === "golden" ? "text-amber-400" :
              tier.name === "silver" ? "text-slate-300" : "text-blue-400"
            }`} />
          </div>

          {/* Certificate preview band */}
          <div className={`rounded-xl border ${tier.border} bg-gradient-to-r ${tier.gradient} p-px mb-6`}>
            <div className="rounded-xl bg-[#080c14]/90 px-5 py-4">
              <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">
                Certificate Preview
              </p>
              <p className="text-sm font-semibold text-white">{userName}</p>
              <p className={`text-xs mt-0.5 bg-gradient-to-r ${tier.gradient} bg-clip-text text-transparent font-medium`}>
                {tier.title} · Re:Cycle Platform · MSSC, AEC
              </p>
            </div>
          </div>

          {/* Hidden canvas for rendering */}
          <canvas ref={canvasRef} className="hidden" />

          {/* Download button */}
          <button
            onClick={handleDownload}
            className={`btn-shimmer group w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white bg-gradient-to-r ${tier.gradient} shadow-lg transition-all hover:scale-[1.02]`}
          >
            <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            Download Certificate (PNG)
          </button>
        </div>
      </GlassCard>
    </motion.div>
  );
}

// ===== Progress bar to next tier (hoisted) =====
interface NextTierProgressProps {
  exchangeCount: number;
  nextTier: TierConfig;
  prevThreshold: number;
}

function NextTierProgress({ exchangeCount, nextTier, prevThreshold }: NextTierProgressProps) {
  const progress = Math.min(
    ((exchangeCount - prevThreshold) / (nextTier.threshold - prevThreshold)) * 100,
    100
  );
  return (
    <GlassCard hover={false} padding="md" className="border-white/5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-slate-300">
          Progress to <span className="font-semibold text-white">{nextTier.title}</span>
        </span>
        <span className="text-xs text-slate-500">
          {exchangeCount} / {nextTier.threshold} exchanges
        </span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          className={`h-full rounded-full bg-gradient-to-r ${nextTier.gradient}`}
        />
      </div>
      <p className="text-xs text-slate-600 mt-2">
        {nextTier.threshold - exchangeCount} more exchange{nextTier.threshold - exchangeCount !== 1 ? "s" : ""} to unlock {nextTier.icon}
      </p>
    </GlassCard>
  );
}

// ===== Main CertificateEngine =====
export function CertificateEngine() {
  const { user } = useAuth();
  if (!user) return null;

  const count = user.exchangeCount;
  const earnedTier = getEarnedTier(count);

  // Find the next tier the user hasn't unlocked yet
  const nextTierIndex = TIER_CONFIGS.findIndex((t) => count < t.threshold);
  const nextTier = nextTierIndex !== -1 ? TIER_CONFIGS[nextTierIndex] : null;
  const prevThreshold = nextTierIndex > 0 ? TIER_CONFIGS[nextTierIndex - 1].threshold : 0;

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/20">
          <Trophy className="h-5 w-5 text-amber-400" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-white font-outfit">Your Certificates</h3>
          <p className="text-xs text-slate-500">{count} exchange{count !== 1 ? "s" : ""} completed</p>
        </div>
      </div>

      {/* Earned certificates */}
      <AnimatePresence>
        {earnedTier ? (
          // Show all tiers the user has earned
          TIER_CONFIGS.filter((t) => count >= t.threshold).reverse().map((tier) => (
            <CertificateCard
              key={tier.name}
              tier={tier}
              userName={user.name}
              exchangeCount={count}
            />
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-xl border border-white/5 bg-white/[0.02] p-6 text-center"
          >
            <Star className="h-8 w-8 text-slate-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-300">No certificates yet</p>
            <p className="text-xs text-slate-500 mt-1">
              Complete your first exchange to earn the <strong className="text-blue-400">Contributor</strong> certificate
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress to next tier */}
      {nextTier && (
        <NextTierProgress
          exchangeCount={count}
          nextTier={nextTier}
          prevThreshold={prevThreshold}
        />
      )}

      {count >= TIER_CONFIGS[TIER_CONFIGS.length - 1].threshold && (
        <p className="text-center text-xs text-amber-400/70">
          🏆 You&apos;ve unlocked all certification tiers!
        </p>
      )}
    </div>
  );
}

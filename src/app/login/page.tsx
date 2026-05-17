"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Shield, AlertCircle, ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { useAuth } from "@/context/AuthContext";

// ===== Stable class constants — defined outside component =====
const INPUT_BASE =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-1 transition-colors";

const INPUT_STUDENT = `${INPUT_BASE} pl-10 pr-4 focus:border-blue-500/50 focus:ring-blue-500/40`;
const INPUT_ADMIN   = `${INPUT_BASE} pl-10 pr-4 focus:border-emerald-500/50 focus:ring-emerald-500/40`;

// ===== Error Banner — defined at module level =====
function ErrorBanner({ message }: { message: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-2 rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400"
    >
      <AlertCircle className="h-4 w-4 flex-shrink-0" />
      {message}
    </motion.div>
  );
}

// ===== Main Page =====
export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<"student" | "admin">("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = login(name, email, activeTab === "admin");
    if (res.success) {
      router.push(activeTab === "admin" ? "/admin" : "/dashboard");
    } else {
      setError(res.error || "Login failed");
    }
  };

  const isAdmin = activeTab === "admin";

  return (
    <div className="relative min-h-screen flex items-center justify-center pt-20 pb-12 px-4">
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#080c14]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-[#60a5fa] to-blue-700 shadow-xl shadow-blue-500/25 mb-4"
          >
            <Shield className="h-8 w-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-white font-outfit">Institutional Login</h1>
          <p className="mt-2 text-sm text-slate-400">
            Access restricted to <span className="text-blue-400 font-medium">@aec.ac.in</span> accounts
          </p>
        </div>

        <GlassCard hover={false} padding="lg" className="border-white/10">
          {/* Role Tabs */}
          <div className="flex rounded-xl bg-white/[0.04] p-1 mb-7 gap-1">
            <button
              type="button"
              onClick={() => { setActiveTab("student"); setError(""); }}
              className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all ${
                !isAdmin
                  ? "bg-[#60a5fa] text-white shadow-lg shadow-blue-500/25"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <User className="h-4 w-4" />
              Student Portal
            </button>
            <button
              type="button"
              onClick={() => { setActiveTab("admin"); setError(""); }}
              className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all ${
                isAdmin
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Shield className="h-4 w-4" />
              MSSC Coordinator
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-5" autoComplete="off">
            {/* Error banner */}
            <AnimatePresence mode="wait">
              {error && <ErrorBanner key="error" message={error} />}
            </AnimatePresence>

            {/* Full Name */}
            <div>
              <label
                htmlFor="login-name"
                className="block text-xs font-medium text-slate-400 mb-1.5 ml-1"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
                <input
                  id="login-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priyanuj Das"
                  className={isAdmin ? INPUT_ADMIN : INPUT_STUDENT}
                />
              </div>
            </div>

            {/* Institutional Email */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-medium text-slate-400 mb-1.5 ml-1"
              >
                Institutional Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@aec.ac.in"
                  className={isAdmin ? INPUT_ADMIN : INPUT_STUDENT}
                />
              </div>
              <p className="mt-1.5 text-[10px] text-slate-600 ml-1">
                Only @aec.ac.in addresses are accepted
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className={`btn-shimmer group relative w-full flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.02] mt-2 ${
                isAdmin
                  ? "bg-gradient-to-r from-emerald-600 to-emerald-500 shadow-emerald-500/25 hover:shadow-emerald-500/40"
                  : "bg-gradient-to-r from-blue-600 to-blue-500 shadow-blue-500/25 hover:shadow-blue-500/40"
              }`}
            >
              Sign In
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { MetricsGrid } from "@/components/dashboard/MetricsGrid";
import { ImpactChart } from "@/components/dashboard/ImpactChart";
import { ExchangeTracker } from "@/components/dashboard/ExchangeTracker";
import { CertificateEngine } from "@/components/ui/CertificateEngine";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getGreeting } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { role, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (role === "guest") router.push("/login");
    else if (role === "admin") router.push("/admin");
  }, [role, router]);

  if (role !== "student") return null;

  return (
    <div className="relative min-h-screen pt-24 pb-20">
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image
          src="/images/dashboard-bg.png"
          alt=""
          fill
          className="object-cover opacity-10"
          priority
        />
        <div className="absolute inset-0 bg-[#080c14]/85" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-blue-400/80 mb-2">
              Impact Dashboard
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-white font-outfit">
              {getGreeting()}, {user?.name?.split(" ")[0] || "Recycler"} ♻️
            </h1>
            <p className="mt-2 text-base text-slate-400">
              Track your exchange contributions, SDG alignment, and certification progress.
            </p>
          </div>
        </ScrollReveal>

        {/* Metrics */}
        <MetricsGrid />

        {/* Charts & Tracker */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ImpactChart />
          <ExchangeTracker />
        </div>

        {/* Certificate Engine */}
        <div className="mt-8">
          <ScrollReveal>
            <div className="mb-4">
              <h2 className="text-xl font-bold text-white font-outfit">Certifications</h2>
              <p className="text-sm text-slate-400 mt-1">
                Earn verified certificates as you contribute to the circular economy.
              </p>
            </div>
            <CertificateEngine />
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

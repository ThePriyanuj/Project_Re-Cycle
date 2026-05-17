"use client";

import { CatalogBrowser } from "@/components/catalog/CatalogBrowser";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BookOpen } from "lucide-react";
import { msscCentre } from "@/lib/mockData";

export default function CatalogPage() {
  return (
    <div className="relative min-h-screen pt-24 pb-20">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <BookOpen className="h-5 w-5 text-emerald-400" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400/80">
                Verified Catalog
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white font-outfit">
              Browse Available Gear
            </h1>
            <p className="mt-2 text-base text-slate-400 max-w-2xl">
              All items are physically verified and RC-tagged by MSSC staff.
              Pick up at <span className="text-white font-medium">{msscCentre.location}</span>,{" "}
              {msscCentre.hours}.
            </p>
          </div>
        </ScrollReveal>

        <CatalogBrowser />
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";

export function LiveActivityTicker() {
  const { activities } = useDashboard();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (activities.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activities.length);
    }, 4000); // rotate every 4s
    return () => clearInterval(interval);
  }, [activities.length]);

  if (activities.length === 0) return null;

  return (
    <div className="bg-[#0A1F12]/90 border-b border-emerald-500/20 py-2 overflow-hidden sticky top-16 sm:top-20 z-40 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-center sm:justify-start gap-3">
        <div className="flex items-center gap-2 text-emerald-400">
          <Bell className="h-3.5 w-3.5 animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Live Activity</span>
        </div>
        <div className="h-4 border-l border-white/20 mx-1 hidden sm:block"></div>
        <div className="relative h-5 flex-1 max-w-2xl overflow-hidden truncate">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-y-0 text-xs text-slate-300 font-medium truncate flex items-center"
            >
              {activities[currentIndex]?.message}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

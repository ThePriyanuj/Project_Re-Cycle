"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, Sparkles } from "lucide-react";

function FloatingParticle({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-emerald-400/20 blur-sm"
      style={{ left: x, top: y, width: size, height: size }}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
        opacity: [0.2, 0.6, 0.2],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 6 + delay,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    />
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
      containerRef.current.style.setProperty("--mouse-x", `${x}px`);
      containerRef.current.style.setProperty("--mouse-y", `${y}px`);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      id="hero"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1F12]/70 via-[#0A1F12]/50 to-[#0A1F12]" />
      </div>

      {/* Animated gradient mesh */}
      <div className="absolute inset-0 z-[1]">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 600px 400px at 30% 40%, rgba(52,211,153,0.15), transparent), radial-gradient(ellipse 500px 300px at 70% 60%, rgba(16,185,129,0.1), transparent)",
            transform: "translate(var(--mouse-x, 0), var(--mouse-y, 0))",
            transition: "transform 0.3s ease-out",
          }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <FloatingParticle delay={0} x="10%" y="20%" size={6} />
        <FloatingParticle delay={1} x="80%" y="15%" size={4} />
        <FloatingParticle delay={2} x="60%" y="70%" size={8} />
        <FloatingParticle delay={3} x="25%" y="80%" size={5} />
        <FloatingParticle delay={1.5} x="90%" y="50%" size={3} />
        <FloatingParticle delay={0.5} x="45%" y="30%" size={7} />
        <FloatingParticle delay={2.5} x="15%" y="55%" size={4} />
        <FloatingParticle delay={3.5} x="75%" y="85%" size={6} />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-400 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Millennium Fellowship × MSSC, AEC</span>
          <Leaf className="h-3.5 w-3.5" />
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white font-outfit leading-[0.95]"
        >
          <span className="block">Pass It Forward,</span>
          <span className="block mt-2 bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-400 bg-clip-text text-transparent">
            Close the Loop
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 mx-auto max-w-2xl text-lg sm:text-xl text-slate-300/80 leading-relaxed"
        >
          The circular economy platform for Assam Engineering College. Seniors donate
          textbooks, lab gear, and tools — juniors acquire them for free through a
          verified institutional loop.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/dashboard"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-emerald-500/25 transition-all duration-300 hover:shadow-emerald-500/40 hover:scale-[1.02]"
          >
            <span className="relative z-10">View Impact Dashboard</span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </Link>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-base font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/20"
          >
            Browse Available Gear
          </Link>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 mx-auto max-w-3xl rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-1"
        >
          <div className="grid grid-cols-3 divide-x divide-white/[0.06]">
            {[
              { value: "395+", label: "Items Exchanged" },
              { value: "163", label: "Active Donors" },
              { value: "8,420", label: "Impact Score" },
            ].map((stat) => (
              <div key={stat.label} className="px-4 py-5 text-center">
                <div className="text-xl sm:text-2xl font-bold text-emerald-400 font-outfit">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0A1F12] to-transparent z-10" />
    </section>
  );
}

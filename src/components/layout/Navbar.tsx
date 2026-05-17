"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Recycle, Menu, X, BarChart3, BookOpen, Home, Shield, LogOut, LogIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { role, user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: "Home", icon: Home, roles: ["guest", "student", "admin"] },
    { href: "/dashboard", label: "Dashboard", icon: BarChart3, roles: ["student"] },
    { href: "/admin", label: "Verification", icon: Shield, roles: ["admin"] },
    { href: "/catalog", label: "Catalog", icon: BookOpen, roles: ["guest", "student", "admin"] },
  ].filter(link => link.roles.includes(role));

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-[#0A1F12]/80 backdrop-blur-2xl border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={cn(
              "flex items-center justify-between transition-all duration-500",
              isScrolled ? "h-16" : "h-20"
            )}
          >
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 shadow-lg shadow-emerald-500/20 transition-transform duration-300 group-hover:scale-110">
                <Recycle className="h-5 w-5 text-white" />
                <div className="absolute inset-0 rounded-xl bg-emerald-400/20 blur-xl transition-opacity group-hover:opacity-100 opacity-0" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-white font-outfit">
                  Re:Cycle
                </span>
                <span className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-emerald-400/60">
                  MSSC × AEC
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-300",
                      isActive
                        ? "text-emerald-400"
                        : "text-slate-400 hover:text-white"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="navbar-active"
                        className="absolute inset-0 rounded-xl bg-emerald-500/10 border border-emerald-500/20"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <Icon className="relative z-10 h-4 w-4" />
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="hidden md:flex items-center gap-4">
              {role === "guest" ? (
                <Link
                  href="/login"
                  className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-blue-500/40 hover:scale-[1.02] flex items-center gap-2"
                >
                  <LogIn className="h-4 w-4" />
                  <span className="relative z-10">Institutional Login</span>
                </Link>
              ) : (
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-slate-300 hidden lg:block">
                    {user?.name}
                  </span>
                  <button
                    onClick={logout}
                    className="flex items-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 transition-all hover:bg-red-500/10 hover:text-red-400 border border-white/10"
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="hidden lg:inline">Logout</span>
                  </button>
                  {role === "student" && (
                    <Link
                      href="/donate"
                      className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:shadow-emerald-500/40 hover:scale-[1.02]"
                    >
                      <span className="relative z-10">Donate Gear</span>
                    </Link>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="relative z-50 flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10"
            >
              {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0A1F12]/95 backdrop-blur-2xl md:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex flex-col items-center justify-center h-full gap-6 px-4"
            >
              {navLinks.map((link, i) => {
                const isActive = pathname === link.href;
                const Icon = link.icon;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.1 }}
                    className="w-full max-w-xs"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-4 rounded-2xl px-8 py-4 text-lg font-medium transition-all w-full",
                        isActive
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "text-slate-300 hover:text-white hover:bg-white/5"
                      )}
                    >
                      <Icon className="h-6 w-6" />
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="mt-4 w-full max-w-xs flex flex-col gap-3"
              >
                {role === "guest" ? (
                  <Link
                    href="/login"
                    onClick={() => setIsMobileOpen(false)}
                    className="flex justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 px-10 py-4 text-lg font-semibold text-white shadow-lg shadow-blue-500/25"
                  >
                    Institutional Login
                  </Link>
                ) : (
                  <>
                    {role === "student" && (
                      <Link
                        href="/donate"
                        onClick={() => setIsMobileOpen(false)}
                        className="flex justify-center rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-10 py-4 text-lg font-semibold text-white shadow-lg shadow-emerald-500/25"
                      >
                        Donate Gear
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setIsMobileOpen(false);
                      }}
                      className="flex justify-center items-center gap-2 rounded-2xl bg-white/5 border border-white/10 px-10 py-4 text-lg font-semibold text-slate-300"
                    >
                      <LogOut className="h-5 w-5" /> Logout
                    </button>
                  </>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

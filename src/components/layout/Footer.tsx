import Link from "next/link";
import { Recycle, ExternalLink, Heart, ArrowUpRight } from "lucide-react";

const footerLinks = [
  {
    title: "Platform",
    links: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Catalog", href: "/catalog" },
      { label: "Circular Loop", href: "/#circular-loop" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "How It Works", href: "/#features" },
      { label: "SDG Progress", href: "/dashboard" },
      { label: "Certification", href: "/dashboard" },
    ],
  },
  {
    title: "Institutional",
    links: [
      { label: "MSSC, AEC", href: "https://www.aec.ac.in", external: true },
      { label: "Millennium Fellowship", href: "https://www.millenniumfellows.org/", external: true },
      { label: "CSE Department", href: "https://www.aec.ac.in/department/cse/", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-[#060F0A]">
      {/* Top gradient */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700">
                <Recycle className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white font-outfit">Re:Cycle</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs mb-4">
              The circular economy platform for Assam Engineering College.
              Managed by the Multi-Skilling and Sustainability Centre (MSSC).
            </p>
            <p className="text-xs text-slate-500 mb-6">
              Project Lead: Priyanuj Das, CSE Coordinator, MSSC
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-all hover:bg-white/10 hover:text-white hover:border-white/20"
                aria-label="GitHub"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400/80 mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-white"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 translate-x-[-2px] transition-all group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-white"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 translate-x-[-2px] transition-all group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0" />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Re:Cycle — MSSC, Assam Engineering College. Millennium Fellowship Project.
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            Made with <Heart className="h-3 w-3 text-emerald-500 fill-emerald-500" /> for AEC
          </p>
        </div>
      </div>
    </footer>
  );
}

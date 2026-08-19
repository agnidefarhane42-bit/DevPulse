"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function Navbar() {
  const { t, locale, setLocale } = useTranslation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: "rgba(10, 10, 15, 0.8)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--border)" }}>
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient)" }}>
            <span className="text-white font-bold text-sm">D</span>
          </div>
          <span className="font-bold text-lg">DevPulse</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm hover:text-white transition-colors" style={{ color: "var(--text-secondary)" }}>
            {t.nav.features}
          </a>
          <a href="#how-it-works" className="text-sm hover:text-white transition-colors" style={{ color: "var(--text-secondary)" }}>
            {t.nav.home}
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLocale(locale === "fr" ? "en" : "fr")}
            className="text-xs px-3 py-1.5 rounded-lg transition-colors"
            style={{ border: "1px solid var(--border)", color: "var(--text-secondary)" }}
          >
            {locale === "fr" ? "EN" : "FR"}
          </button>
          <Link href="/dashboard" className="text-sm hidden md:block" style={{ color: "var(--text-secondary)" }}>
            {t.nav.dashboard}
          </Link>
          <Link href="/onboarding" className="btn-primary text-sm !px-5 !py-2">
            {t.nav.getStarted}
          </Link>
        </div>
      </div>
    </nav>
  );
}

"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="py-12 px-6" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient)" }}>
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="font-bold text-lg">DevPulse</span>
            </Link>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              {t.footer.madeWith}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm" style={{ color: "var(--text-secondary)" }}>{t.footer.product}</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-sm hover:text-white transition-colors" style={{ color: "var(--text-muted)" }}>{t.nav.features}</a></li>
              <li><Link href="/dashboard" className="text-sm hover:text-white transition-colors" style={{ color: "var(--text-muted)" }}>{t.nav.dashboard}</Link></li>
              <li><Link href="/onboarding" className="text-sm hover:text-white transition-colors" style={{ color: "var(--text-muted)" }}>{t.nav.getStarted}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm" style={{ color: "var(--text-secondary)" }}>{t.footer.company}</h4>
            <ul className="space-y-2">
              <li><a href="https://github.com/agnidefarhane42-bit/DevPulse" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-white transition-colors" style={{ color: "var(--text-muted)" }}>GitHub</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm" style={{ color: "var(--text-secondary)" }}>{t.footer.legal}</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm hover:text-white transition-colors" style={{ color: "var(--text-muted)" }}>{t.footer.privacy}</a></li>
              <li><a href="#" className="text-sm hover:text-white transition-colors" style={{ color: "var(--text-muted)" }}>{t.footer.terms}</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 text-center" style={{ borderTop: "1px solid var(--border)" }}>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © 2026 DevPulse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

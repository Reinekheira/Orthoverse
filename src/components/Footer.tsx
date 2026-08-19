import { Activity, Mail, Linkedin, Twitter, Github } from 'lucide-react';
import { NAV_LINKS, PROJECT_NAME } from '@/config/site';

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-ink-900/60">
      <div className="container-px py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 shadow-glow-sm">
                <Activity className="h-5 w-5 text-white" strokeWidth={2.4} />
              </span>
              <span className="font-display text-lg font-bold text-white">
                {PROJECT_NAME}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Rehearse. Prepare. Improve. An immersive VR and AI platform for
              surgical training and preoperative planning.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-brand-400/40 hover:bg-brand-500/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold text-white">Navigation</h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-sm font-semibold text-white">Contact</h4>
            <a
              href="#contact"
              className="mt-4 flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" />
              hello@orthoverse.io
            </a>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white">
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © 2026 {PROJECT_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Currently in early-stage prototype development.
          </p>
        </div>
      </div>
    </footer>
  );
}

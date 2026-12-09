import { Sparkles, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="aces-footer relative z-10 border-t border-slate-800/80 bg-[#02050d] py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 sm:px-6 md:flex-row lg:px-8">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/35 bg-black p-1 shadow-[0_0_24px_rgba(34,211,238,0.2)]">
            <img
              src="/images/aces-logo.jpg"
              alt="ACES Logo"
              className="aces-logo-blend h-full w-full rounded-full object-contain"
            />
          </div>
          <div>
            <div className="font-[family-name:var(--font-display)] text-lg font-extrabold tracking-[0.16em] text-cyan-300">
              ACES
            </div>
            <div className="text-xs text-slate-400">
              Association of Computer Engineering Students · &ldquo;Catalyst for Growth&rdquo;
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <a
            href="mailto:acesclub2425@gmail.com"
            className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-cyan-200"
          >
            <Mail className="h-3.5 w-3.5 text-cyan-300" />
            Contact ACES: acesclub2425@gmail.com
          </a>
          <a
            href="https://www.instagram.com/aces_official_._?evlk=MTl2bHN4ejA0czF1Zw=="
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-pink-300"
          >
            <Instagram className="h-3.5 w-3.5 text-pink-400" />
            Follow ACES on Instagram
          </a>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-500">
          <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
          <span className="whitespace-nowrap">Sinhgad Institutes · ACES 2026–27</span>
          <span className="flex flex-col items-center leading-tight text-slate-400">
            <span>Developed by</span>
            <span className="whitespace-nowrap font-semibold text-slate-300">Sameer Mahato</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

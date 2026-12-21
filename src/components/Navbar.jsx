import { useState, useEffect } from 'react';
import { Menu, X, Database, Sparkles, Sun, Moon } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Upcoming Events', href: '#events' },
  { label: 'Photo Gallery', href: '#gallery' },
  { label: 'Representatives', href: '#representatives' },
];

export default function Navbar({
  theme = 'dark',
  isFreshersLocked = false,
  onToggleTheme,
  onOpenAdmin,
  onOpenRegister,
  onNavigateSection,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(href);
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`aces-nav-pill flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-6 ${
            scrolled
              ? 'glass-panel border-cyan-400/25 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
              : 'border border-white/10 bg-slate-950/45 backdrop-blur-md'
          }`}
        >
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="group flex items-center gap-3"
          >
            <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/35 bg-black p-0.5 shadow-[0_0_18px_rgba(34,211,238,0.28)] transition group-hover:border-cyan-300">
              <img
                src="/images/aces-logo.jpg"
                alt="ACES Logo"
                className="aces-logo-blend h-full w-full rounded-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="font-[family-name:var(--font-display)] text-base font-extrabold tracking-[0.16em] text-cyan-300 sm:text-lg">
                ACES
              </div>
              <div className="hidden text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase sm:block">
                Catalyst for Growth
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="text-sm font-medium text-slate-300 transition hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            {onToggleTheme && !isFreshersLocked && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                className="theme-toggle-btn flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:scale-105 cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-amber-300" />
                ) : (
                  <Moon className="h-4 w-4 text-indigo-700" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={onOpenAdmin}
              className="flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-950/40 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:border-cyan-400/65 hover:bg-cyan-900/40 cursor-pointer"
            >
              <Database className="h-3.5 w-3.5 text-cyan-300" />
              <span>Registrations DB</span>
            </button>

            <button
              type="button"
              onClick={onOpenRegister}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-300 via-sky-400 to-fuchsia-400 px-4 py-2 text-xs font-bold tracking-wide text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.35)] transition hover:scale-[1.02] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Register Event</span>
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            {onToggleTheme && !isFreshersLocked && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                className="theme-toggle-btn flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-amber-300" />
                ) : (
                  <Moon className="h-4 w-4 text-indigo-700" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="aces-mobile-menu-btn rounded-xl border border-slate-800 bg-slate-900/80 p-2 text-slate-200 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="glass-panel mt-2 rounded-2xl p-4 md:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 hover:bg-cyan-500/10 hover:text-cyan-300"
                >
                  {item.label}
                </a>
              ))}
              <hr className="border-slate-800" />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAdmin();
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-950/40 px-3 py-2.5 text-xs font-semibold text-cyan-200 cursor-pointer"
                >
                  <Database className="h-3.5 w-3.5" />
                  Admin database
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenRegister();
                  }}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-300 to-sky-400 px-3 py-2.5 text-xs font-bold text-slate-950 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Register Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

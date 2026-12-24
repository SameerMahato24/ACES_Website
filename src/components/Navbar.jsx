import { useState, useEffect } from 'react';
import { Menu, X, Database, Sparkles, Sun, Moon } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Upcoming Events', href: '#events' },
  { label: 'Photo Gallery', href: '#gallery' },
  { label: 'Representatives', href: '#representatives' },
];

export default function Navbar({
  onOpenAdmin,
  onOpenRegister,
  onNavigateSection,
  isFreshersLocked = false,
  isAarambhLocked = false,
  theme = 'dark',
  onToggleTheme,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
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

  const isThemeLocked = isFreshersLocked || isAarambhLocked;
  const isDarkUi = isThemeLocked || theme === 'dark';

  return (
    <header className="fixed top-0 right-0 left-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 backdrop-blur-xl transition-all duration-300 sm:px-6 sm:py-3 ${
          isFreshersLocked
            ? 'border-white/12 bg-[#060916]/88 shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
            : isAarambhLocked
              ? 'border-amber-300/14 bg-[#0b0a09]/88 shadow-[0_14px_40px_rgba(0,0,0,0.5)]'
              : scrolled
                ? 'border-[var(--aces-nav-border)] bg-[var(--aces-nav-bg)] shadow-[0_14px_38px_rgba(2,6,23,0.22)]'
                : 'border-[var(--aces-nav-border)] bg-[var(--aces-nav-bg)] shadow-[0_8px_28px_rgba(2,6,23,0.14)]'
        }`}
      >
        {/* Brand */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="group flex shrink-0 items-center gap-3"
        >
          <div
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border p-0.5 transition ${
              isDarkUi
                ? 'border-sky-400/50 bg-[#070c18] shadow-[0_0_16px_rgba(56,189,248,0.25)] group-hover:border-sky-300'
                : 'border-slate-900/15 bg-slate-900 shadow-sm group-hover:border-amber-500'
            }`}
          >
            <img
              src="/images/aces-logo.jpg"
              alt="ACES Logo"
              className="aces-logo-blend h-full w-full rounded-full object-contain"
            />
          </div>
          <div className="leading-none">
            <div
              className={`font-[family-name:var(--font-syne)] text-lg font-extrabold tracking-[0.14em] ${
                isDarkUi
                  ? 'bg-gradient-to-r from-[#5eead4] via-[#7dd3fc] to-[#bae6fd] bg-clip-text text-transparent'
                  : 'text-slate-900'
              }`}
            >
              ACES
            </div>
            <div
              className={`mt-1 hidden text-[9px] font-semibold tracking-[0.18em] uppercase sm:block ${
                isDarkUi ? 'text-slate-300/80' : 'text-slate-500'
              }`}
            >
              Catalyst for Growth
            </div>
          </div>
        </a>

        {/* Center Navigation Links (matching picture reference) */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className={`group relative py-1 text-[13.5px] font-semibold transition ${
                isDarkUi
                  ? 'text-slate-100/90 hover:text-[#f5c942]'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              {item.label}
              <span
                className={`absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                  isDarkUi ? 'bg-[#f5c942]' : 'bg-amber-600'
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Right Actions matching picture reference + Theme Toggle */}
        <div className="hidden items-center gap-2.5 md:flex">
          {!isThemeLocked && onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border transition ${
                isDarkUi
                  ? 'border-white/14 bg-white/6 text-[#f5c942] hover:border-[#f5c942]/50 hover:bg-white/12'
                  : 'border-slate-900/12 bg-slate-900/5 text-slate-700 hover:border-amber-500/50 hover:bg-amber-50 hover:text-amber-700'
              }`}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenAdmin}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              isDarkUi
                ? 'border-sky-400/28 bg-[#0b192d]/85 text-sky-100 hover:border-sky-300/60 hover:bg-[#102644]'
                : 'border-slate-900/15 bg-white text-slate-700 hover:border-sky-500/50 hover:text-slate-950'
            }`}
          >
            <Database className={`h-3.5 w-3.5 ${isDarkUi ? 'text-sky-300' : 'text-sky-600'}`} />
            <span>Registrations DB</span>
          </button>

          <button
            type="button"
            onClick={onOpenRegister}
            className="aces-register-pill inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold tracking-wide"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Register Event</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          {!isThemeLocked && onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border ${
                isDarkUi
                  ? 'border-white/14 bg-white/8 text-[#f5c942]'
                  : 'border-slate-900/12 bg-slate-900/5 text-slate-700'
              }`}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border ${
              isDarkUi
                ? 'border-white/14 bg-white/8 text-white'
                : 'border-slate-900/12 bg-slate-900/5 text-slate-900'
            }`}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className={`mx-auto mt-2 max-w-7xl rounded-2xl border p-4 shadow-2xl backdrop-blur-xl md:hidden ${
            isDarkUi
              ? 'border-white/12 bg-[#0b1222]/96 text-white'
              : 'border-slate-900/10 bg-white/98 text-slate-900'
          }`}
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  isDarkUi
                    ? 'text-slate-100 hover:bg-white/8 hover:text-[#f5c942]'
                    : 'text-slate-800 hover:bg-slate-100 hover:text-amber-700'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className={`my-2 h-px ${isDarkUi ? 'bg-white/10' : 'bg-slate-200'}`} />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAdmin();
                }}
                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold ${
                  isDarkUi
                    ? 'border-sky-400/30 bg-[#0f1d33] text-sky-100'
                    : 'border-slate-300 bg-slate-50 text-slate-800'
                }`}
              >
                <Database className="h-3.5 w-3.5 text-sky-400" />
                Registrations DB
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenRegister();
                }}
                className="aces-register-pill flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-extrabold"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Register Event
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

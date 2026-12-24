export default function Footer({ onNavigateSection, onOpenRegister, onOpenAdmin }) {
  const go = (e, href) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(href);
    }
  };

  return (
    <footer
      id="contact"
      className="aces-footer relative z-10 overflow-hidden border-t border-white/10 bg-[#070b14] pt-20 pb-0 text-white"
    >
      {/* Subtle dark atmospheric photo texture matching Antra footer */}
      <img
        src="/images/gallery/2026-27/team-bonding-2026-photo-01.jpeg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.14] grayscale"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(20,21,19,0.92)_0%,rgba(26,25,23,0.86)_60%,rgba(16,16,14,0.96)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c3a160]/55 bg-[#0e0f0d] p-0.5 shadow-[0_0_20px_rgba(195,161,96,0.2)]">
                <img
                  src="/images/aces-logo.jpg"
                  alt="ACES Logo"
                  className="aces-logo-blend h-full w-full rounded-full object-contain"
                />
              </div>
              <div className="flex items-center gap-1.5 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-[0.1em] text-white">
                ACES
                <span className="h-2 w-2 rounded-full bg-[#c3a160]" />
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#c6c3bc]">
              Association of Computer Engineering Students — transforming ambition into
              meaningful technical, cultural, and leadership experiences.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#99968e]">
              Department of Computer Engineering
              <br />
              Sinhgad Institutes · ACES 2026–27
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 font-[family-name:var(--font-display)] text-lg font-bold text-white">
              Navigate
            </h3>
            <ul className="space-y-3 text-sm font-semibold text-white/90">
              <li>
                <a href="#top" onClick={(e) => go(e, '#top')} className="transition hover:text-[#d7c090]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => go(e, '#about')} className="transition hover:text-[#d7c090]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#events" onClick={(e) => go(e, '#events')} className="transition hover:text-[#d7c090]">
                  Upcoming Events
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => go(e, '#gallery')} className="transition hover:text-[#d7c090]">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a
                  href="#representatives"
                  onClick={(e) => go(e, '#representatives')}
                  className="transition hover:text-[#d7c090]"
                >
                  Our Team
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Club Links */}
          <div className="lg:col-span-2">
            <ul className="space-y-3 text-sm font-semibold text-white/90">
              <li>
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="cursor-pointer transition hover:text-[#d7c090]"
                >
                  Register Event
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="cursor-pointer transition hover:text-[#d7c090]"
                >
                  Admin Database
                </button>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/aces_official_._?evlk=MTl2bHN4ejA0czF1Zw=="
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[#d7c090]"
                >
                  Instagram Feed
                </a>
              </li>
              <li>
                <a
                  href="mailto:acesclub2425@gmail.com"
                  className="transition hover:text-[#d7c090]"
                >
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Highlight (matching video right column) */}
          <div className="lg:col-span-4">
            <div className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Contact Us
            </div>
            <a
              href="mailto:acesclub2425@gmail.com"
              className="mt-5 inline-flex items-center gap-3 text-sm font-medium text-[#d2cfc8] transition hover:text-[#e2cc9c] sm:text-base"
            >
              <img src="/images/icons/gmail.svg" alt="Gmail" className="h-6 w-6 shrink-0" />
              acesclub2425@gmail.com
            </a>

            <div className="mt-4 flex flex-col items-start gap-3 text-sm font-medium text-[#d2cfc8]">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 transition hover:text-[#e2cc9c]"
              >
                <img src="/images/icons/linkedin.svg" alt="LinkedIn" className="h-6 w-6 shrink-0" />
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/aces_official_._?evlk=MTl2bHN4ejA0czF1Zw=="
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 transition hover:text-[#e2cc9c]"
              >
                <img src="/images/icons/instagram.svg" alt="Instagram" className="h-6 w-6 shrink-0" />
                Follow us on Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Hairline Copyright Row */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-white/10 py-6 text-center text-xs text-[#aba8a0]">
          <span>© 2026 ACES. All Rights Reserved.</span>
          <span className="hidden text-white/25 sm:inline">·</span>
          <span>Sinhgad Institutes · Computer Engineering</span>
          <span className="hidden text-white/25 sm:inline">·</span>
          <span>
            Developed by <strong className="font-semibold text-[#e2cc9c]">Sameer Mahato</strong>
          </span>
        </div>
      </div>

      {/* Giant Edge-to-Edge Watermark replacing "antra" with "ACES" + same gradient fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 -mb-[0.14em] flex w-full select-none items-end justify-center overflow-hidden px-4 pt-2"
      >
        <span
          className="footer-watermark-gradient block font-[family-name:var(--font-display)] font-extrabold tracking-[0.06em] uppercase"
          style={{
            fontSize: 'clamp(5.5rem, 25vw, 22rem)',
            lineHeight: 0.78,
          }}
        >
          ACES
        </span>
      </div>
    </footer>
  );
}

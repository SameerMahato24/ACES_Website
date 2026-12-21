/**
 * Modular Digital Pass Theme Registry
 * -----------------------------------
 * Add new AARAMBH competitions or ACES events here in a single place.
 * Both the backend pass/email/PDF generator and frontend confirmation UI
 * read directly from this configuration.
 */

export const PASS_THEMES = {
  FRESHERS: {
    key: 'FRESHERS',
    prefix: 'FRS-2026',
    eventCategoryLabel: 'VIP NIGHTLIFE · WELCOME PASS',
    subtitle: "ACES Freshers' Party 2026–27",
    motif: 'disco',
    isLight: false,
    palette: {
      bg: '#090617',
      bgSecondary: '#120C29',
      border: '#C026D3',
      accent: '#E879F9',
      accentSecondary: '#22D3EE',
      textPrimary: '#F8FAFC',
      textMuted: '#A5B4FC',
      badgeBg: '#2A1044',
      badgeText: '#F5D0FE',
      qrDark: '#090617',
      qrLight: '#FFFFFF',
    },
    typography: {
      displayStyle: 'modern',
      fontStack: "'Outfit', 'Helvetica Neue', Arial, sans-serif",
      accentFont: "'Syne', 'Helvetica Neue', Arial, sans-serif",
    },
  },

  KALAKRITI: {
    key: 'KALAKRITI',
    prefix: 'AAR-KLK',
    eventCategoryLabel: 'ART FESTIVAL · CANVAS PASS',
    subtitle: 'ACES AARAMBH · Live Art & Painting',
    editionTag: 'ATELIER EDITION · 2026',
    serialLabel: 'FINE ART ARENA',
    motif: 'canvas',
    isLight: false,
    palette: {
      bg: '#1A0402',
      bgSecondary: '#2A0703',
      bgGradientStart: '#8F0A02',
      bgGradientMid: '#D93804',
      bgGradientEnd: '#FF6A00',
      stubBg: '#140301',
      border: '#FF6A00',
      accent: '#FF8524',
      accentSecondary: '#DC2604',
      glow: 'rgba(255, 106, 0, 0.35)',
      textPrimary: '#FFF7F0',
      textMuted: '#FFC69E',
      badgeBg: 'rgba(255, 106, 0, 0.2)',
      badgeText: '#FFD8B8',
      qrDark: '#1A0402',
      qrLight: '#FFF8F2',
    },
    typography: {
      displayStyle: 'editorial',
      fontStack: "'Outfit', 'Helvetica Neue', Arial, sans-serif",
      accentFont: "'Syne', 'Cormorant Garamond', sans-serif",
    },
  },

  KURUKSHETRA: {
    key: 'KURUKSHETRA',
    prefix: 'AAR-KRK',
    eventCategoryLabel: 'ESPORTS · COMBAT PASS',
    subtitle: 'ACES AARAMBH · Competitive Gaming',
    editionTag: 'ARENA DIVISION · 2026',
    serialLabel: 'PRO GAMING FLOOR',
    motif: 'katana',
    isLight: false,
    palette: {
      bg: '#090E1A',
      bgSecondary: '#111829',
      bgGradientStart: '#0B1221',
      bgGradientMid: '#1E0D17',
      bgGradientEnd: '#7F1124',
      stubBg: '#060911',
      border: '#EF233C',
      accent: '#EF233C',
      accentSecondary: '#E2E8F0',
      glow: 'rgba(239, 35, 60, 0.34)',
      textPrimary: '#F8FAFC',
      textMuted: '#CBD5E1',
      badgeBg: 'rgba(239, 35, 60, 0.18)',
      badgeText: '#FECDD3',
      qrDark: '#090E1A',
      qrLight: '#FFFFFF',
    },
    typography: {
      displayStyle: 'modern',
      fontStack: "'Outfit', 'Segoe UI', Arial, sans-serif",
      accentFont: "'Syne', 'Segoe UI', sans-serif",
    },
  },

  NRITYA: {
    key: 'NRITYA',
    prefix: 'AAR-NRT',
    eventCategoryLabel: 'DANCE STAGE · PERFORMER PASS',
    subtitle: 'ACES AARAMBH · Rhythm & Choreography',
    editionTag: 'MAIN STAGE · 2026',
    serialLabel: 'SPOTLIGHT ARENA',
    motif: 'wave',
    isLight: false,
    palette: {
      bg: '#14041A',
      bgSecondary: '#22072B',
      bgGradientStart: '#23062E',
      bgGradientMid: '#8F1359',
      bgGradientEnd: '#E69D00',
      stubBg: '#0F0214',
      border: '#F5B700',
      accent: '#F5B700',
      accentSecondary: '#FF4D94',
      glow: 'rgba(245, 183, 0, 0.30)',
      textPrimary: '#FFFBEF',
      textMuted: '#F5D0FE',
      badgeBg: 'rgba(244, 63, 158, 0.22)',
      badgeText: '#FFE4A3',
      qrDark: '#14041A',
      qrLight: '#FFFDF5',
    },
    typography: {
      displayStyle: 'editorial',
      fontStack: "'Outfit', Georgia, serif",
      accentFont: "'Cormorant Garamond', Georgia, serif",
    },
  },

  KALPA: {
    key: 'KALPA',
    prefix: 'AAR-KLP',
    eventCategoryLabel: 'HACKATHON · BUILDER PASS',
    subtitle: 'ACES AARAMBH · Build & Pitch Arena',
    editionTag: 'DEV SPRINT · 2026',
    serialLabel: 'CODE & SYSTEMS',
    motif: 'grid',
    isLight: false,
    palette: {
      bg: '#030A18',
      bgSecondary: '#07142C',
      bgGradientStart: '#040E24',
      bgGradientMid: '#0F3080',
      bgGradientEnd: '#00B8D9',
      stubBg: '#020712',
      border: '#00E5FF',
      accent: '#00E5FF',
      accentSecondary: '#3B82F6',
      glow: 'rgba(0, 229, 255, 0.28)',
      textPrimary: '#F0F9FF',
      textMuted: '#93C5FD',
      badgeBg: 'rgba(0, 229, 255, 0.14)',
      badgeText: '#A5F3FC',
      qrDark: '#030A18',
      qrLight: '#F8FAFC',
    },
    typography: {
      displayStyle: 'tech',
      fontStack: "'Outfit', 'Segoe UI', Arial, sans-serif",
      accentFont: "'JetBrains Mono', 'Courier New', monospace",
    },
  },

  YANTRA: {
    key: 'YANTRA',
    prefix: 'AAR-YNT',
    eventCategoryLabel: 'HARDWARE EXPO · MAKER PASS',
    subtitle: 'ACES AARAMBH · IoT & Robotics Showcase',
    editionTag: 'FOUNDRY LAB · 2026',
    serialLabel: 'EMBEDDED ARENA',
    motif: 'circuit',
    isLight: false,
    palette: {
      bg: '#04110D',
      bgSecondary: '#081E17',
      bgGradientStart: '#041711',
      bgGradientMid: '#065F46',
      bgGradientEnd: '#0FA968',
      stubBg: '#020B08',
      border: '#10F5A0',
      accent: '#10F5A0',
      accentSecondary: '#F59E0B',
      glow: 'rgba(16, 245, 160, 0.26)',
      textPrimary: '#ECFDF5',
      textMuted: '#99F6D3',
      badgeBg: 'rgba(16, 245, 160, 0.14)',
      badgeText: '#A7F3D0',
      qrDark: '#04110D',
      qrLight: '#F6FFF9',
    },
    typography: {
      displayStyle: 'tech',
      fontStack: "'Outfit', 'Segoe UI', Arial, sans-serif",
      accentFont: "'JetBrains Mono', 'Courier New', monospace",
    },
  },

  DRISHTI: {
    key: 'DRISHTI',
    prefix: 'AAR-DRS',
    eventCategoryLabel: 'PHOTOGRAPHY · PRESS PASS',
    subtitle: 'ACES AARAMBH · Optical Storytelling',
    editionTag: 'GOLDEN HOUR · 2026',
    serialLabel: 'ƒ/1.8 · ISO 100',
    motif: 'aperture',
    isLight: false,
    palette: {
      bg: '#080C12',
      bgSecondary: '#111926',
      bgGradientStart: '#0B111A',
      bgGradientMid: '#1C3654',
      bgGradientEnd: '#C27A1A',
      stubBg: '#05080C',
      border: '#F2A93B',
      accent: '#F2A93B',
      accentSecondary: '#7DD3FC',
      glow: 'rgba(242, 169, 59, 0.28)',
      textPrimary: '#F8FAFC',
      textMuted: '#CBD5E1',
      badgeBg: 'rgba(242, 169, 59, 0.16)',
      badgeText: '#FDE68A',
      qrDark: '#080C12',
      qrLight: '#FFFFFF',
    },
    typography: {
      displayStyle: 'editorial',
      fontStack: "'Outfit', 'Segoe UI', sans-serif",
      accentFont: "'Cormorant Garamond', Georgia, serif",
    },
  },

  DRISHYA: {
    key: 'DRISHYA',
    prefix: 'AAR-DRY',
    eventCategoryLabel: 'SHORT FILM · DIRECTOR PASS',
    subtitle: 'ACES AARAMBH · 35mm Cinema Challenge',
    editionTag: 'SCREENING · 2026',
    serialLabel: 'FRAME 024A · 24FPS',
    motif: 'reel',
    isLight: false,
    palette: {
      bg: '#0B0807',
      bgSecondary: '#121E22',
      bgGradientStart: '#0F2E36',
      bgGradientMid: '#0D4A56',
      bgGradientEnd: '#EA580C',
      stubBg: '#070505',
      border: '#F97316',
      accent: '#FB923C',
      accentSecondary: '#2DD4BF',
      glow: 'rgba(249, 115, 22, 0.30)',
      textPrimary: '#FFF7ED',
      textMuted: '#FED7AA',
      badgeBg: 'rgba(249, 115, 22, 0.18)',
      badgeText: '#FFEDD5',
      qrDark: '#0B0807',
      qrLight: '#FFF9F2',
    },
    typography: {
      displayStyle: 'editorial',
      fontStack: "'Outfit', 'Segoe UI', sans-serif",
      accentFont: "'Cormorant Garamond', Georgia, serif",
    },
  },

  LITERARY: {
    key: 'LITERARY',
    prefix: 'AAR-LIT',
    eventCategoryLabel: 'LITERARY · EDITORIAL PASS',
    subtitle: 'ACES AARAMBH · Wordcraft & Oratory',
    editionTag: 'ARCHIVE · 2026',
    serialLabel: 'EDITORIAL DESK',
    motif: 'editorial',
    isLight: true,
    palette: {
      bg: '#FBF8F1',
      bgSecondary: '#F4ECDC',
      bgGradientStart: '#FAF5EA',
      bgGradientMid: '#EFE4CE',
      bgGradientEnd: '#E5D3B3',
      stubBg: '#F0E6D2',
      border: '#A87D32',
      accent: '#9A6B21',
      accentSecondary: '#3F2E18',
      glow: 'rgba(154, 107, 33, 0.18)',
      textPrimary: '#1E1914',
      textMuted: '#6A5B47',
      badgeBg: '#EFE4CE',
      badgeText: '#785016',
      qrDark: '#1E1914',
      qrLight: '#FBF8F1',
    },
    typography: {
      displayStyle: 'editorial',
      fontStack: "Georgia, 'Cormorant Garamond', serif",
      accentFont: "Georgia, 'Cormorant Garamond', serif",
    },
  },

  SPORTS: {
    key: 'SPORTS',
    prefix: 'AAR-SPT',
    eventCategoryLabel: 'ATHLETICS · COMPETITOR PASS',
    subtitle: 'ACES AARAMBH · Field & Track Arena',
    editionTag: 'CHAMPIONSHIP · 2026',
    serialLabel: 'TRACK ARENA',
    motif: 'katana',
    isLight: false,
    palette: {
      bg: '#06111D',
      bgSecondary: '#0C2036',
      bgGradientStart: '#071B30',
      bgGradientMid: '#0369A1',
      bgGradientEnd: '#EAB308',
      stubBg: '#040B14',
      border: '#38BDF8',
      accent: '#FACC15',
      accentSecondary: '#38BDF8',
      glow: 'rgba(56, 189, 248, 0.28)',
      textPrimary: '#F8FAFC',
      textMuted: '#BAE6FD',
      badgeBg: 'rgba(56, 189, 248, 0.16)',
      badgeText: '#E0F2FE',
      qrDark: '#06111D',
      qrLight: '#FFFFFF',
    },
    typography: {
      displayStyle: 'modern',
      fontStack: "'Outfit', 'Segoe UI', sans-serif",
      accentFont: "'Syne', sans-serif",
    },
  },

  DEFAULT_AARAMBH: {
    key: 'DEFAULT_AARAMBH',
    prefix: 'AAR-GEN',
    eventCategoryLabel: 'ACES AARAMBH · FESTIVAL PASS',
    subtitle: 'Annual Tech-Cultural Conclave',
    editionTag: 'FLAGSHIP · 2026',
    serialLabel: 'ALL-ACCESS ARENA',
    motif: 'canvas',
    isLight: false,
    palette: {
      bg: '#120705',
      bgSecondary: '#1C0B08',
      bgGradientStart: '#630E07',
      bgGradientMid: '#A62C08',
      bgGradientEnd: '#E86A0C',
      stubBg: '#0B0403',
      border: '#F97316',
      accent: '#FB923C',
      accentSecondary: '#FACC15',
      glow: 'rgba(249, 115, 22, 0.30)',
      textPrimary: '#FFF8F1',
      textMuted: '#FED7AA',
      badgeBg: 'rgba(249, 115, 22, 0.18)',
      badgeText: '#FFEDD5',
      qrDark: '#120705',
      qrLight: '#FFFFFF',
    },
    typography: {
      displayStyle: 'modern',
      fontStack: "'Outfit', 'Segoe UI', sans-serif",
      accentFont: "'Syne', sans-serif",
    },
  },

  DEFAULT: {
    key: 'DEFAULT',
    prefix: 'ACES-2026',
    eventCategoryLabel: 'ACES OFFICIAL EVENT PASS',
    subtitle: 'Association of Computer Engineering Students',
    editionTag: 'OFFICIAL · 2026',
    serialLabel: 'VERIFIED ENTRY',
    motif: 'minimal',
    isLight: false,
    palette: {
      bg: '#070E1D',
      bgSecondary: '#0F1B33',
      border: '#1D4ED8',
      accent: '#22D3EE',
      accentSecondary: '#38BDF8',
      textPrimary: '#F8FAFC',
      textMuted: '#94A3B8',
      badgeBg: '#0F294A',
      badgeText: '#A5F3FC',
      qrDark: '#070E1D',
      qrLight: '#FFFFFF',
    },
    typography: {
      displayStyle: 'modern',
      fontStack: "'Outfit', 'Segoe UI', sans-serif",
      accentFont: "'Syne', sans-serif",
    },
  },
};

export function resolveCompetitionKey(eventId, extraDetails = {}) {
  const id = String(eventId || '').toLowerCase();
  if (id.includes('freshers')) return 'FRESHERS';

  const compRaw = String(extraDetails?.competition || '').trim().toUpperCase();
  if (compRaw) {
    const token = compRaw.split(/[\s-]+/)[0];
    if (PASS_THEMES[token]) return token;
    if (compRaw.includes('PAINT') || compRaw.includes('ART')) return 'KALAKRITI';
    if (compRaw.includes('HACK') || compRaw.includes('CODE') || compRaw.includes('TECH')) return 'KALPA';
    if (compRaw.includes('HARD') || compRaw.includes('ROBOT') || compRaw.includes('IOT')) return 'YANTRA';
    if (compRaw.includes('GAME') || compRaw.includes('ESPORT')) return 'KURUKSHETRA';
    if (compRaw.includes('DANC') || compRaw.includes('MUSIC') || compRaw.includes('CULT')) return 'NRITYA';
    if (compRaw.includes('PHOTO')) return 'DRISHTI';
    if (compRaw.includes('FILM')) return 'DRISHYA';
    if (compRaw.includes('LIT') || compRaw.includes('DEBATE') || compRaw.includes('ESSAY')) return 'LITERARY';
    if (compRaw.includes('SPORT')) return 'SPORTS';
  }

  if (id.includes('aarambh')) return 'DEFAULT_AARAMBH';
  return 'DEFAULT';
}

export function getPassTheme(eventId, extraDetails = {}, explicitKey = '') {
  if (explicitKey && PASS_THEMES[explicitKey]) {
    return PASS_THEMES[explicitKey];
  }
  const key = resolveCompetitionKey(eventId, extraDetails);
  return PASS_THEMES[key] || PASS_THEMES.DEFAULT;
}

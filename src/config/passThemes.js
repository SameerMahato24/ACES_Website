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
    eventCategoryLabel: 'ART & DESIGN · GALLERY PASS',
    subtitle: 'ACES AARAMBH · Live Canvas & Fine Art',
    motif: 'canvas',
    isLight: true,
    palette: {
      bg: '#FAF6EF',
      bgSecondary: '#F2EAE0',
      border: '#D6C7B4',
      accent: '#B4533C',
      accentSecondary: '#A67C37',
      textPrimary: '#1F1B18',
      textMuted: '#6E6257',
      badgeBg: '#EFE2D4',
      badgeText: '#8C3B2B',
      qrDark: '#1F1B18',
      qrLight: '#FAF6EF',
    },
    typography: {
      displayStyle: 'editorial',
      fontStack: "Georgia, 'Cormorant Garamond', 'Times New Roman', serif",
      accentFont: "Georgia, 'Cormorant Garamond', serif",
    },
  },

  KALPA: {
    key: 'KALPA',
    prefix: 'AAR-KLP',
    eventCategoryLabel: 'TECH & CODING · HACKATHON PASS',
    subtitle: 'ACES AARAMBH · Build & Pitch Arena',
    motif: 'grid',
    isLight: false,
    palette: {
      bg: '#050B16',
      bgSecondary: '#0B1628',
      border: '#164E63',
      accent: '#22D3EE',
      accentSecondary: '#38BDF8',
      textPrimary: '#F1F5F9',
      textMuted: '#94A3B8',
      badgeBg: '#082F49',
      badgeText: '#67E8F9',
      qrDark: '#050B16',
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
    eventCategoryLabel: 'HARDWARE & ROBOTICS · MAKER PASS',
    subtitle: 'ACES AARAMBH · IoT & Embedded Expo',
    motif: 'circuit',
    isLight: false,
    palette: {
      bg: '#061210',
      bgSecondary: '#0C211D',
      border: '#065F46',
      accent: '#34D399',
      accentSecondary: '#FBBF24',
      textPrimary: '#ECFDF5',
      textMuted: '#86EFAC',
      badgeBg: '#064E3B',
      badgeText: '#A7F3D0',
      qrDark: '#061210',
      qrLight: '#FFFFFF',
    },
    typography: {
      displayStyle: 'tech',
      fontStack: "'Outfit', 'Segoe UI', Arial, sans-serif",
      accentFont: "'JetBrains Mono', 'Courier New', monospace",
    },
  },

  KURUKSHETRA: {
    key: 'KURUKSHETRA',
    prefix: 'AAR-KRK',
    eventCategoryLabel: 'ESPORTS & GAMING · ARENA PASS',
    subtitle: 'ACES AARAMBH · Competitive Gaming',
    motif: 'reticle',
    isLight: false,
    palette: {
      bg: '#0A0716',
      bgSecondary: '#15102B',
      border: '#5B21B6',
      accent: '#A78BFA',
      accentSecondary: '#F43F5E',
      textPrimary: '#F8FAFC',
      textMuted: '#C4B5FD',
      badgeBg: '#2E1065',
      badgeText: '#DDD6FE',
      qrDark: '#0A0716',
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
    eventCategoryLabel: 'CULTURAL & STAGE · PERFORMER PASS',
    subtitle: 'ACES AARAMBH · Rhythm & Dance Stage',
    motif: 'wave',
    isLight: false,
    palette: {
      bg: '#140910',
      bgSecondary: '#22101B',
      border: '#9D174D',
      accent: '#F59E0B',
      accentSecondary: '#FB7185',
      textPrimary: '#FFFBEB',
      textMuted: '#FDE68A',
      badgeBg: '#4C0519',
      badgeText: '#FECDD3',
      qrDark: '#140910',
      qrLight: '#FFFBEB',
    },
    typography: {
      displayStyle: 'editorial',
      fontStack: "'Outfit', Georgia, serif",
      accentFont: "'Cormorant Garamond', Georgia, serif",
    },
  },

  DRISHTI: {
    key: 'DRISHTI',
    prefix: 'AAR-DRS',
    eventCategoryLabel: 'PHOTOGRAPHY · VIEWFINDER PASS',
    subtitle: 'ACES AARAMBH · Visual Storytelling',
    motif: 'aperture',
    isLight: false,
    palette: {
      bg: '#0A101B',
      bgSecondary: '#121C2E',
      border: '#1E3A5F',
      accent: '#38BDF8',
      accentSecondary: '#E2E8F0',
      textPrimary: '#F8FAFC',
      textMuted: '#93C5FD',
      badgeBg: '#0F2942',
      badgeText: '#BAE6FD',
      qrDark: '#0A101B',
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
    subtitle: 'ACES AARAMBH · Cinema & Storytelling',
    motif: 'reel',
    isLight: false,
    palette: {
      bg: '#120B08',
      bgSecondary: '#1E130E',
      border: '#7C2D12',
      accent: '#FB923C',
      accentSecondary: '#FDBA74',
      textPrimary: '#FFF7ED',
      textMuted: '#FED7AA',
      badgeBg: '#431407',
      badgeText: '#FFEDD5',
      qrDark: '#120B08',
      qrLight: '#FFF7ED',
    },
    typography: {
      displayStyle: 'editorial',
      fontStack: "'Outfit', 'Segoe UI', sans-serif",
      accentFont: "'Cormorant Garamond', Georgia, serif",
    },
  },

  CHAKRAVYUH: {
    key: 'CHAKRAVYUH',
    prefix: 'AAR-CKV',
    eventCategoryLabel: 'CODE HUNT · EXPEDITION PASS',
    subtitle: 'ACES AARAMBH · Multi-Spot Clue & Code Hunt',
    motif: 'compass',
    isLight: false,
    palette: {
      bg: '#041114',
      bgSecondary: '#081E22',
      border: '#0F766E',
      accent: '#2DD4BF',
      accentSecondary: '#FBBF24',
      textPrimary: '#F0FDFA',
      textMuted: '#99F6E4',
      badgeBg: '#134E4A',
      badgeText: '#CCFBF1',
      qrDark: '#041114',
      qrLight: '#FFFFFF',
    },
    typography: {
      displayStyle: 'tech',
      fontStack: "'Outfit', 'Segoe UI', Arial, sans-serif",
      accentFont: "'JetBrains Mono', 'Courier New', monospace",
    },
  },

  VIJAYPATH: {
    key: 'VIJAYPATH',
    prefix: 'AAR-VJP',
    eventCategoryLabel: 'CAREER PREP · PLACEMENT PASS',
    subtitle: 'ACES AARAMBH · Aptitude, GD, Coding & Interview',
    motif: 'steps',
    isLight: false,
    palette: {
      bg: '#0C0B07',
      bgSecondary: '#17140C',
      border: '#A16207',
      accent: '#FACC15',
      accentSecondary: '#F8FAFC',
      textPrimary: '#FEFCE8',
      textMuted: '#FDE68A',
      badgeBg: '#422006',
      badgeText: '#FEF08A',
      qrDark: '#0C0B07',
      qrLight: '#FFFFFF',
    },
    typography: {
      displayStyle: 'modern',
      fontStack: "'Outfit', 'Segoe UI', Arial, sans-serif",
      accentFont: "'Syne', 'Segoe UI', sans-serif",
    },
  },

  LITERARY: {
    key: 'LITERARY',
    prefix: 'AAR-LIT',
    eventCategoryLabel: 'LITERARY · EDITORIAL PASS',
    subtitle: 'ACES AARAMBH · Wordcraft & Oratory',
    motif: 'editorial',
    isLight: true,
    palette: {
      bg: '#FBF8F1',
      bgSecondary: '#F4ECDC',
      border: '#C9B282',
      accent: '#9A6B21',
      accentSecondary: '#3F2E18',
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
    eventCategoryLabel: 'ATHLETICS & SPORTS · COMPETITOR PASS',
    subtitle: 'ACES AARAMBH · Field & Track Arena',
    motif: 'reticle',
    isLight: false,
    palette: {
      bg: '#08121E',
      bgSecondary: '#0F2136',
      border: '#0369A1',
      accent: '#38BDF8',
      accentSecondary: '#FACC15',
      textPrimary: '#F8FAFC',
      textMuted: '#BAE6FD',
      badgeBg: '#0C4A6E',
      badgeText: '#E0F2FE',
      qrDark: '#08121E',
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
    eventCategoryLabel: 'ACES AARAMBH · OFFICIAL PASS',
    subtitle: 'Annual Tech-Cultural Conclave',
    motif: 'grid',
    isLight: false,
    palette: {
      bg: '#060D1C',
      bgSecondary: '#0D1930',
      border: '#1E40AF',
      accent: '#38BDF8',
      accentSecondary: '#F59E0B',
      textPrimary: '#F8FAFC',
      textMuted: '#94A3B8',
      badgeBg: '#0F2749',
      badgeText: '#BAE6FD',
      qrDark: '#060D1C',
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
    if (compRaw.includes('CHAKRA') || compRaw.includes('CLUE') || compRaw.includes('TREASURE')) return 'CHAKRAVYUH';
    if (compRaw.includes('VIJAY') || compRaw.includes('PLACEMENT')) return 'VIJAYPATH';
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

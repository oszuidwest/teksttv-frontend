/** ZuidWest TV editions: palettes and header logos follow the design files. */
export const themes = {
  baronie: {
    logo: '/logos/baronie.svg',
    accent: '#82ba26',
    accentDark: '#003500',
    accentMid: '#42ab33',
    accentDeep: '#008c3b',
    clockIcon: '#42ab33',
    // Darker green where contrast counts: white date text on the light band,
    // and the ticker arrow on the light ticker.
    dateBg: '#0a7533',
    tickerArrow: '#0a7533',
    tickerBg: '#e0eec9',
    surface: '#e9e9e9',
  },
  heerlijkheid: {
    logo: '/logos/heerlijkheid.svg',
    accent: '#e57c7c',
    accentDark: '#330000',
    accentMid: '#d34848',
    accentDeep: '#cc0000',
    clockIcon: '#cc0000',
    dateBg: 'transparent',
    tickerArrow: '#cc0000',
    tickerBg: '#ffd9d9',
    surface: '#e9e9e9',
  },
  markiezaat: {
    logo: '/logos/markiezaat.svg',
    accent: '#009fe3',
    accentDark: '#000035',
    accentMid: '#0064d7',
    accentDeep: '#0033cc',
    clockIcon: '#0064d7',
    dateBg: 'transparent',
    tickerArrow: '#009fe3',
    tickerBg: '#bfe7f8',
    surface: '#e9e9e9',
  },
  // Current ZuidWest TV1 and TV2 look, kept on /zuidwest-1/ and /zuidwest-2/
  // until those channels move to their edition pages.
  tv1: {
    logo: '/logos/top-bar.svg',
    accent: '#82ba26',
    accentDark: '#003500',
    accentMid: '#42ab33',
    accentDeep: '#008c3b',
    clockIcon: '#42ab33',
    dateBg: 'transparent',
    tickerArrow: '#82ba26',
    tickerBg: '#e0eec9',
    surface: '#e9e9e9',
  },
  tv2: {
    logo: '/logos/top-bar.svg',
    accent: '#009fe3',
    accentDark: '#000035',
    accentMid: '#0064d7',
    accentDeep: '#0033cc',
    clockIcon: '#0064d7',
    dateBg: 'transparent',
    tickerArrow: '#009fe3',
    tickerBg: '#bfe7f8',
    surface: '#e9e9e9',
  },
} as const

export type ThemeName = keyof typeof themes

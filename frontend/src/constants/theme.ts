/**
 * Design System & Theme Constants
 * Centralize all design tokens here
 */

export const COLORS = {
  // Primary - Medical/Doctor Orange
  PRIMARY: '#E67E22',
  PRIMARY_DARK: '#D35400',
  PRIMARY_LIGHT: '#F39C12',

  // Secondary
  SECONDARY: '#00BCD4',
  SECONDARY_DARK: '#0097A7',
  SECONDARY_LIGHT: '#4DD0E1',

  // Neutral
  WHITE: '#FFFFFF',
  BLACK: '#000000',
  GRAY_50: '#F9FAFB',
  GRAY_100: '#F3F4F6',
  GRAY_200: '#E5E7EB',
  GRAY_300: '#D1D5DB',
  GRAY_400: '#9CA3AF',
  GRAY_500: '#6B7280',
  GRAY_600: '#4B5563',
  GRAY_700: '#374151',
  GRAY_800: '#1F2937',
  GRAY_900: '#111827',

  // Semantic
  SUCCESS: '#10B981',
  ERROR: '#EF4444',
  WARNING: '#F59E0B',
  INFO: '#3B82F6',

  // Backgrounds
  BG_PRIMARY: '#FFFFFF',
  BG_SECONDARY: '#F3F4F6',
  BG_TERTIARY: '#E5E7EB',

  // Text
  TEXT_PRIMARY: '#111827',
  TEXT_SECONDARY: '#6B7280',
  TEXT_TERTIARY: '#9CA3AF',
  TEXT_INVERSE: '#FFFFFF',
};

export const Colors = {
  light: {
    ...COLORS,
    icon: COLORS.PRIMARY,
    tint: COLORS.PRIMARY,
    background: COLORS.BG_PRIMARY,
    text: COLORS.TEXT_PRIMARY,
  },
  dark: {
    ...COLORS,
    icon: COLORS.PRIMARY_LIGHT,
    tint: COLORS.PRIMARY_LIGHT,
    background: COLORS.BG_PRIMARY,
    text: COLORS.TEXT_PRIMARY,
  },
} as const;

export const Fonts = {
  rounded: 'System',
  mono: 'Courier New',
  sans: 'System',
};

export const SPACING = {
  XS: 4,
  SM: 8,
  MD: 12,
  LG: 16,
  XL: 20,
  XXL: 24,
  XXXL: 32,
};

export const BORDER_RADIUS = {
  NONE: 0,
  SM: 4,
  MD: 8,
  LG: 12,
  XL: 16,
  FULL: 9999,
};

export const FONT_SIZES = {
  XS: 10,
  SM: 12,
  BASE: 14,
  LG: 16,
  XL: 18,
  XXL: 20,
  XXXL: 24,
  HUGE: 32,
};

export const FONT_WEIGHTS = {
  LIGHT: '300' as const,
  NORMAL: '400' as const,
  MEDIUM: '500' as const,
  SEMI_BOLD: '600' as const,
  BOLD: '700' as const,
  EXTRA_BOLD: '800' as const,
};

export const LINE_HEIGHTS = {
  TIGHT: 1.2,
  NORMAL: 1.5,
  RELAXED: 1.75,
  LOOSE: 2,
};

export const SHADOWS = {
  SM: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  },
  MD: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  LG: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 10.32,
    elevation: 13,
  },
};

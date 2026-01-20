/**
 * Stream Pilot - Color System
 * 
 * This file contains all color definitions for the app.
 * NEVER hardcode colors in components - always import from here.
 * 
 * Usage:
 * import { colors, palette } from '@/constants/colors';
 */

// =============================================================================
// PALETTE - Raw color values
// =============================================================================
// These are the base colors. Use semantic colors in components instead.

export const palette = {
  // Primary colors (Indigo)
  indigo50: '#EEF2FF',
  indigo100: '#E0E7FF',
  indigo200: '#C7D2FE',
  indigo300: '#A5B4FC',
  indigo400: '#818CF8',
  indigo500: '#6366F1',
  indigo600: '#4F46E5',
  indigo700: '#4338CA',
  indigo800: '#3730A3',
  indigo900: '#312E81',

  // Secondary colors (Pink)
  pink50: '#FDF2F8',
  pink100: '#FCE7F3',
  pink200: '#FBCFE8',
  pink300: '#F9A8D4',
  pink400: '#F472B6',
  pink500: '#EC4899',
  pink600: '#DB2777',
  pink700: '#BE185D',
  pink800: '#9D174D',
  pink900: '#831843',

  // Neutral colors (Gray scale for dark theme)
  gray50: '#FAFAFA',
  gray100: '#F4F4F5',
  gray200: '#E4E4E7',
  gray300: '#D4D4D8',
  gray400: '#A1A1AA',
  gray500: '#71717A',
  gray600: '#52525B',
  gray700: '#3F3F46',
  gray800: '#27272A',
  gray900: '#18181B',
  gray950: '#0F0F0F',

  // Semantic colors
  white: '#FFFFFF',
  black: '#000000',
  
  // Success (Green)
  green50: '#F0FDF4',
  green500: '#22C55E',
  green600: '#16A34A',
  green700: '#15803D',

  // Warning (Amber)
  amber50: '#FFFBEB',
  amber500: '#F59E0B',
  amber600: '#D97706',
  amber700: '#B45309',

  // Error (Red)
  red50: '#FEF2F2',
  red500: '#EF4444',
  red600: '#DC2626',
  red700: '#B91C1C',

  // Info (Blue)
  blue50: '#EFF6FF',
  blue500: '#3B82F6',
  blue600: '#2563EB',
  blue700: '#1D4ED8',
} as const;


// =============================================================================
// SEMANTIC COLORS - Use these in components
// =============================================================================
// These map palette colors to their purpose in the UI.

export const colors = {
  // Brand colors
  primary: palette.indigo500,
  primaryLight: palette.indigo400,
  primaryDark: palette.indigo600,
  primaryMuted: palette.indigo500 + '20', // 20% opacity
  
  secondary: palette.pink500,
  secondaryLight: palette.pink400,
  secondaryDark: palette.pink600,

  // Backgrounds
  background: palette.gray950,        // Main app background (#0F0F0F)
  surface: palette.gray900,           // Card backgrounds (#18181B)
  surfaceElevated: palette.gray800,   // Elevated elements (#27272A)
  surfaceHover: palette.gray700,      // Hover states

  // Borders
  border: palette.gray700,            // Default border
  borderLight: palette.gray600,       // Lighter border
  borderFocus: palette.indigo500,     // Focus state border

  // Text colors
  text: palette.white,                // Primary text
  textSecondary: palette.gray300,     // Secondary text
  textMuted: palette.gray400,         // Muted/placeholder text
  textDisabled: palette.gray500,      // Disabled text
  textInverse: palette.gray950,       // Text on light backgrounds

  // Status colors
  success: palette.green500,
  successLight: palette.green50,
  successDark: palette.green700,

  warning: palette.amber500,
  warningLight: palette.amber50,
  warningDark: palette.amber700,

  error: palette.red500,
  errorLight: palette.red50,
  errorDark: palette.red700,

  info: palette.blue500,
  infoLight: palette.blue50,
  infoDark: palette.blue700,

  // Interactive states
  overlay: 'rgba(0, 0, 0, 0.5)',       // Modal overlay
  overlayLight: 'rgba(0, 0, 0, 0.3)',  // Light overlay
  
  // Specific UI elements
  tabBar: palette.gray900,
  tabBarBorder: palette.gray800,
  inputBackground: palette.gray800,
  
  // Gradients (use with LinearGradient)
  gradientPrimary: [palette.indigo600, palette.indigo500],
  gradientSecondary: [palette.pink600, palette.pink500],
  gradientDark: [palette.gray950, palette.gray900],
} as const;


// =============================================================================
// TYPE EXPORTS
// =============================================================================

export type PaletteColor = keyof typeof palette;
export type SemanticColor = keyof typeof colors;

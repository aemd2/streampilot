/**
 * Stream Pilot - Typography System
 * 
 * This file contains all typography definitions for the app.
 * NEVER hardcode font sizes or families - always import from here.
 * 
 * Usage:
 * import { fontFamily, fontSize, textStyles } from '@/constants/typography';
 */

import { TextStyle } from 'react-native';

// =============================================================================
// FONT FAMILIES
// =============================================================================
// Using Inter font from @expo-google-fonts/inter
// Make sure to load fonts in _layout.tsx before using

export const fontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;


// =============================================================================
// FONT SIZES
// =============================================================================
// Consistent size scale for all text elements

export const fontSize = {
  /** 10px - Very small text, badges */
  xxs: 10,
  /** 12px - Captions, labels */
  xs: 12,
  /** 14px - Small body text, secondary info */
  sm: 14,
  /** 16px - Default body text */
  md: 16,
  /** 18px - Large body text */
  lg: 18,
  /** 20px - H3 headings */
  xl: 20,
  /** 24px - H2 headings */
  xxl: 24,
  /** 32px - H1 headings */
  xxxl: 32,
  /** 40px - Display text, hero sections */
  display: 40,
} as const;


// =============================================================================
// FONT WEIGHTS
// =============================================================================
// Map of weight names to React Native weight values

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
};


// =============================================================================
// LINE HEIGHTS
// =============================================================================
// Line heights matched to font sizes for proper vertical rhythm

export const lineHeight = {
  xxs: 14,
  xs: 16,
  sm: 20,
  md: 24,
  lg: 28,
  xl: 28,
  xxl: 32,
  xxxl: 40,
  display: 48,
} as const;


// =============================================================================
// LETTER SPACING
// =============================================================================
// Subtle letter spacing adjustments for different text sizes

export const letterSpacing = {
  tight: -0.5,
  normal: 0,
  wide: 0.5,
  wider: 1,
} as const;


// =============================================================================
// TEXT STYLES - Pre-built combinations
// =============================================================================
// Use these directly in Text components for consistency

export const textStyles: Record<string, TextStyle> = {
  // Display - Hero sections, large titles
  display: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.display,
    lineHeight: lineHeight.display,
    letterSpacing: letterSpacing.tight,
  },

  // Headings
  h1: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xxxl,
    lineHeight: lineHeight.xxxl,
    letterSpacing: letterSpacing.tight,
  },
  h2: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.xxl,
    lineHeight: lineHeight.xxl,
    letterSpacing: letterSpacing.tight,
  },
  h3: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.xl,
    lineHeight: lineHeight.xl,
  },
  h4: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.lg,
    lineHeight: lineHeight.lg,
  },

  // Body text
  body: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
  },
  bodyMedium: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
  },
  bodySemiBold: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
  },
  bodySmall: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
  },
  bodySmallMedium: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
  },

  // Captions and labels
  caption: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    lineHeight: lineHeight.xs,
  },
  captionMedium: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    lineHeight: lineHeight.xs,
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
    letterSpacing: letterSpacing.wide,
  },

  // Special
  button: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
  },
  buttonSmall: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
  },
  link: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
    textDecorationLine: 'underline',
  },
  code: {
    fontFamily: 'monospace',
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
  },
} as const;


// =============================================================================
// TYPE EXPORTS
// =============================================================================

export type FontFamily = keyof typeof fontFamily;
export type FontSize = keyof typeof fontSize;
export type TextStyleName = keyof typeof textStyles;

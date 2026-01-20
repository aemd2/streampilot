/**
 * Stream Pilot - Border Radius System
 * 
 * This file contains all border radius values for the app.
 * NEVER hardcode border radius - always import from here.
 * 
 * Usage:
 * import { radius } from '@/constants/radius';
 * 
 * Example:
 * <View style={{ borderRadius: radius.md }} />
 */

// =============================================================================
// BORDER RADIUS SCALE
// =============================================================================

export const radius = {
  /** 0px - No rounding (sharp corners) */
  none: 0,
  
  /** 4px - Subtle rounding */
  xs: 4,
  
  /** 8px - Small rounding (inputs, small buttons) */
  sm: 8,
  
  /** 12px - Default rounding (cards, buttons) */
  md: 12,
  
  /** 16px - Medium rounding (modals, large cards) */
  lg: 16,
  
  /** 20px - Large rounding */
  xl: 20,
  
  /** 24px - Extra large rounding */
  xxl: 24,
  
  /** 9999px - Full rounding (pills, avatars) */
  full: 9999,
} as const;


// =============================================================================
// COMPONENT-SPECIFIC RADIUS
// =============================================================================
// Pre-defined radius for common UI elements

export const componentRadius = {
  // Buttons
  button: radius.md,
  buttonSmall: radius.sm,
  buttonPill: radius.full,
  
  // Inputs
  input: radius.md,
  textArea: radius.md,
  
  // Cards
  card: radius.lg,
  cardSmall: radius.md,
  
  // Modals
  modal: radius.xl,
  bottomSheet: radius.xxl,
  
  // Avatars
  avatar: radius.full,
  avatarSquare: radius.md,
  
  // Badges
  badge: radius.full,
  badgeSquare: radius.xs,
  
  // Images
  image: radius.md,
  imageLarge: radius.lg,
  
  // Tooltips
  tooltip: radius.sm,
  
  // Toast notifications
  toast: radius.md,
} as const;


// =============================================================================
// TYPE EXPORTS
// =============================================================================

export type RadiusSize = keyof typeof radius;

/**
 * Stream Pilot - Shadow System
 * 
 * This file contains all shadow definitions for the app.
 * NEVER hardcode shadow values - always import from here.
 * 
 * Note: React Native shadows work differently on iOS and Android.
 * - iOS uses shadow* properties
 * - Android uses elevation
 * 
 * Usage:
 * import { shadows } from '@/constants/shadows';
 * 
 * Example:
 * <View style={[styles.card, shadows.md]} />
 */

import { ViewStyle } from 'react-native';

// =============================================================================
// SHADOW DEFINITIONS
// =============================================================================

export const shadows: Record<string, ViewStyle> = {
  /** No shadow */
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },

  /** Subtle shadow - for slight elevation */
  xs: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 1,
  },

  /** Small shadow - for cards, inputs */
  sm: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },

  /** Medium shadow - for dropdowns, popovers */
  md: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },

  /** Large shadow - for modals, dialogs */
  lg: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },

  /** Extra large shadow - for floating elements */
  xl: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 12,
  },

  /** 2XL shadow - for prominent floating elements */
  xxl: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.4,
    shadowRadius: 32,
    elevation: 16,
  },
} as const;


// =============================================================================
// COMPONENT-SPECIFIC SHADOWS
// =============================================================================

export const componentShadows: Record<string, ViewStyle> = {
  /** Cards and surfaces */
  card: shadows.sm,
  
  /** Elevated cards */
  cardElevated: shadows.md,
  
  /** Input fields (focus state) */
  inputFocus: shadows.sm,
  
  /** Buttons (pressed state) */
  buttonPressed: shadows.xs,
  
  /** Floating action button */
  fab: shadows.lg,
  
  /** Bottom sheet */
  bottomSheet: shadows.xl,
  
  /** Modal */
  modal: shadows.xxl,
  
  /** Dropdown menu */
  dropdown: shadows.md,
  
  /** Toast notification */
  toast: shadows.md,
  
  /** Tab bar */
  tabBar: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  
  /** Header */
  header: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
} as const;


// =============================================================================
// GLOW EFFECTS
// =============================================================================
// For glowing effects (like focus rings)

export const glows: Record<string, ViewStyle> = {
  /** Primary glow for focus states */
  primary: {
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 0,
  },
  
  /** Success glow */
  success: {
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 0,
  },
  
  /** Error glow */
  error: {
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 0,
  },
} as const;


// =============================================================================
// TYPE EXPORTS
// =============================================================================

export type ShadowSize = keyof typeof shadows;

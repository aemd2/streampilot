/**
 * Stream Pilot - Spacing System
 * 
 * This file contains all spacing values for margins, padding, and gaps.
 * NEVER hardcode spacing values - always import from here.
 * 
 * Usage:
 * import { spacing } from '@/constants/spacing';
 * 
 * Example:
 * <View style={{ padding: spacing.md, marginBottom: spacing.lg }} />
 */

// =============================================================================
// SPACING SCALE
// =============================================================================
// Based on 4px base unit for consistent rhythm
// All values are multiples of 4

export const spacing = {
  /** 0px - No spacing */
  none: 0,
  
  /** 2px - Hairline spacing */
  xxs: 2,
  
  /** 4px - Minimal spacing */
  xs: 4,
  
  /** 8px - Small spacing (tight elements) */
  sm: 8,
  
  /** 12px - Medium-small spacing */
  md: 12,
  
  /** 16px - Default spacing (most common) */
  lg: 16,
  
  /** 20px - Medium-large spacing */
  xl: 20,
  
  /** 24px - Large spacing (section gaps) */
  xxl: 24,
  
  /** 32px - Extra large spacing */
  xxxl: 32,
  
  /** 40px - Huge spacing */
  huge: 40,
  
  /** 48px - Section padding */
  section: 48,
  
  /** 64px - Large section gaps */
  sectionLarge: 64,
} as const;


// =============================================================================
// GAP PRESETS
// =============================================================================
// Common gap values for flex containers

export const gap = {
  /** 4px - Tight gap for inline elements */
  tight: spacing.xs,
  
  /** 8px - Small gap for compact lists */
  small: spacing.sm,
  
  /** 12px - Default gap */
  default: spacing.md,
  
  /** 16px - Medium gap for card grids */
  medium: spacing.lg,
  
  /** 24px - Large gap for sections */
  large: spacing.xxl,
} as const;


// =============================================================================
// COMPONENT-SPECIFIC SPACING
// =============================================================================
// Pre-defined spacing for common UI patterns

export const componentSpacing = {
  // Input fields
  inputPaddingHorizontal: spacing.lg,
  inputPaddingVertical: spacing.md,
  inputGap: spacing.sm,
  
  // Buttons
  buttonPaddingHorizontal: spacing.xl,
  buttonPaddingVertical: spacing.md,
  buttonGap: spacing.sm,
  buttonSmallPaddingHorizontal: spacing.lg,
  buttonSmallPaddingVertical: spacing.sm,
  
  // Cards
  cardPadding: spacing.lg,
  cardGap: spacing.md,
  
  // Lists
  listItemPaddingHorizontal: spacing.lg,
  listItemPaddingVertical: spacing.md,
  listItemGap: spacing.md,
  
  // Modals
  modalPadding: spacing.xl,
  modalGap: spacing.lg,
  
  // Sections
  sectionPadding: spacing.xxl,
  sectionGap: spacing.xl,
} as const;


// =============================================================================
// TYPE EXPORTS
// =============================================================================

export type SpacingSize = keyof typeof spacing;
export type GapSize = keyof typeof gap;

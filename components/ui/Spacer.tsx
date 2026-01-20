/**
 * Spacer Component
 * 
 * Adds consistent spacing between elements.
 * 
 * @example
 * <Spacer size="md" />
 * <Spacer size="lg" horizontal />
 * <Spacer flex />
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';

import { spacing } from '@/constants';
import { SpacingSize } from '@/types';

// =============================================================================
// TYPES
// =============================================================================

interface SpacerProps {
  /** Spacing size */
  size?: SpacingSize;
  /** Horizontal spacer (width instead of height) */
  horizontal?: boolean;
  /** Flexible spacer (takes remaining space) */
  flex?: boolean;
}

// =============================================================================
// CONSTANTS
// =============================================================================

const SIZE_MAP: Record<SpacingSize, number> = {
  none: 0,
  xxs: spacing.xxs,
  xs: spacing.xs,
  sm: spacing.sm,
  md: spacing.md,
  lg: spacing.lg,
  xl: spacing.xl,
  xxl: spacing.xxl,
  xxxl: spacing.xxxl,
};

// =============================================================================
// COMPONENT
// =============================================================================

export function Spacer({
  size = 'md',
  horizontal = false,
  flex = false,
}: SpacerProps) {
  if (flex) {
    return <View style={styles.flex} />;
  }

  const dimension = SIZE_MAP[size];

  return (
    <View
      style={
        horizontal
          ? { width: dimension }
          : { height: dimension }
      }
    />
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});

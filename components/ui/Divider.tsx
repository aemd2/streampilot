/**
 * Divider Component
 * 
 * Horizontal line separator with optional label.
 * 
 * @example
 * <Divider />
 * <Divider spacing="lg" />
 * <Divider label="OR" />
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';

import { colors, spacing, layout } from '@/constants';
import { Text } from './Text';
import { SpacingSize } from '@/types';

// =============================================================================
// TYPES
// =============================================================================

interface DividerProps {
  /** Vertical spacing around divider */
  spacing?: SpacingSize;
  /** Center label text */
  label?: string;
}

// =============================================================================
// CONSTANTS
// =============================================================================

const SPACING_MAP: Record<SpacingSize, number> = {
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

export function Divider({
  spacing: spacingProp = 'md',
  label,
}: DividerProps) {
  const verticalSpacing = SPACING_MAP[spacingProp];

  if (label) {
    return (
      <View style={[styles.container, { marginVertical: verticalSpacing }]}>
        <View style={styles.line} />
        <Text variant="caption" color="textMuted" style={styles.label}>
          {label}
        </Text>
        <View style={styles.line} />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.simpleLine,
        { marginVertical: verticalSpacing },
      ]}
    />
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  line: {
    flex: 1,
    height: layout.dividerHeight,
    backgroundColor: colors.border,
  },
  simpleLine: {
    height: layout.dividerHeight,
    backgroundColor: colors.border,
  },
  label: {
    marginHorizontal: spacing.md,
  },
});

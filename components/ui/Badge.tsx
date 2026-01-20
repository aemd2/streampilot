/**
 * Badge Component
 * 
 * Status indicator badge with multiple variants.
 * 
 * @example
 * <Badge variant="success">Active</Badge>
 * <Badge variant="error">Failed</Badge>
 * <Badge count={5} />
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';

import { colors, spacing, radius, fontSize, fontFamily } from '@/constants';
import { Text } from './Text';
import { BadgeVariant } from '@/types';

// =============================================================================
// TYPES
// =============================================================================

interface BadgeProps {
  /** Badge variant */
  variant?: BadgeVariant;
  /** Badge text content */
  children?: string;
  /** Numeric count (alternative to children) */
  count?: number;
  /** Max count before showing + */
  max?: number;
  /** Size */
  size?: 'sm' | 'md';
}

// =============================================================================
// CONSTANTS
// =============================================================================

const VARIANT_STYLES = {
  default: {
    background: colors.surfaceElevated,
    text: colors.textSecondary,
  },
  success: {
    background: colors.success + '20', // 20% opacity
    text: colors.success,
  },
  warning: {
    background: colors.warning + '20',
    text: colors.warning,
  },
  error: {
    background: colors.error + '20',
    text: colors.error,
  },
  info: {
    background: colors.info + '20',
    text: colors.info,
  },
};

// =============================================================================
// COMPONENT
// =============================================================================

export function Badge({
  variant = 'default',
  children,
  count,
  max = 99,
  size = 'md',
}: BadgeProps) {
  const variantStyle = VARIANT_STYLES[variant];
  
  // Determine display text
  let displayText = children;
  if (count !== undefined) {
    displayText = count > max ? `${max}+` : String(count);
  }

  return (
    <View
      style={[
        styles.badge,
        size === 'sm' && styles.badgeSm,
        { backgroundColor: variantStyle.background },
      ]}
    >
      <Text
        style={[
          styles.text,
          size === 'sm' && styles.textSm,
          { color: variantStyle.text },
        ]}
      >
        {displayText}
      </Text>
    </View>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
  badgeSm: {
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
  },
  text: {
    fontSize: fontSize.xs,
    fontFamily: fontFamily.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  textSm: {
    fontSize: fontSize.xxs,
  },
});

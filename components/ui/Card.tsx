/**
 * Card Component
 * 
 * Container component for grouping content.
 * 
 * @example
 * <Card>
 *   <Text>Card content</Text>
 * </Card>
 * <Card onPress={handlePress} variant="elevated">
 *   <Text>Pressable card</Text>
 * </Card>
 */

import React from 'react';
import {
  View,
  TouchableOpacity,
  ViewProps,
  TouchableOpacityProps,
  StyleSheet,
} from 'react-native';

import { colors, spacing, radius, shadows } from '@/constants';
import { SpacingSize } from '@/types';

// =============================================================================
// TYPES
// =============================================================================

interface CardProps extends ViewProps {
  /** Card variant */
  variant?: 'default' | 'elevated' | 'outlined';
  /** Padding size */
  padding?: SpacingSize | 'none';
  /** Press handler - makes card touchable */
  onPress?: () => void;
  /** Children */
  children: React.ReactNode;
}

// =============================================================================
// CONSTANTS
// =============================================================================

const PADDING_MAP: Record<SpacingSize | 'none', number> = {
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

export function Card({
  variant = 'default',
  padding = 'lg',
  onPress,
  style,
  children,
  ...props
}: CardProps) {
  const cardStyle = [
    styles.card,
    variant === 'default' && styles.default,
    variant === 'elevated' && styles.elevated,
    variant === 'outlined' && styles.outlined,
    { padding: PADDING_MAP[padding] },
    style,
  ];

  // If pressable, wrap in TouchableOpacity
  if (onPress) {
    return (
      <TouchableOpacity
        style={cardStyle}
        onPress={onPress}
        activeOpacity={0.8}
        {...(props as TouchableOpacityProps)}
      >
        {children}
      </TouchableOpacity>
    );
  }

  // Otherwise, use View
  return (
    <View style={cardStyle} {...props}>
      {children}
    </View>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
  },
  default: {
    backgroundColor: colors.surface,
  },
  elevated: {
    backgroundColor: colors.surfaceElevated,
    ...shadows.sm,
  },
  outlined: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
});

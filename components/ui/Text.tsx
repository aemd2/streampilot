/**
 * Text Component
 * 
 * Consistent typography component for all text rendering.
 * Uses design system text styles.
 * 
 * @example
 * <Text variant="h1">Heading</Text>
 * <Text variant="body" color="textMuted">Description</Text>
 */

import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';

import { colors, textStyles } from '@/constants';
import { TextVariant } from '@/types';

// =============================================================================
// TYPES
// =============================================================================

interface TextProps extends RNTextProps {
  /** Typography variant */
  variant?: TextVariant;
  /** Text color - semantic color name or custom color */
  color?: keyof typeof colors | string;
  /** Center text */
  center?: boolean;
  /** Children */
  children: React.ReactNode;
}

// =============================================================================
// COMPONENT
// =============================================================================

export function Text({
  variant = 'body',
  color = 'text',
  center = false,
  style,
  children,
  ...props
}: TextProps) {
  // Get text style from design system
  const variantStyle = textStyles[variant] || textStyles.body;
  
  // Get color - check if it's a semantic color or custom
  const textColor = color in colors 
    ? colors[color as keyof typeof colors] 
    : color;

  return (
    <RNText
      style={[
        variantStyle,
        { color: textColor },
        center && styles.center,
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  center: {
    textAlign: 'center',
  },
});

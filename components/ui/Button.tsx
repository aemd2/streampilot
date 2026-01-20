/**
 * Button Component
 * 
 * Consistent button component with multiple variants and states.
 * 
 * @example
 * <Button variant="primary" onPress={handleSubmit}>Submit</Button>
 * <Button variant="ghost" icon="add-outline">Add Item</Button>
 * <Button loading>Saving...</Button>
 */

import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, radius, layout } from '@/constants';
import { Text } from './Text';
import { ButtonVariant, ButtonSize } from '@/types';

// =============================================================================
// TYPES
// =============================================================================

interface ButtonProps extends Omit<TouchableOpacityProps, 'children'> {
  /** Button variant */
  variant?: ButtonVariant;
  /** Button size */
  size?: ButtonSize;
  /** Button text */
  children?: React.ReactNode;
  /** Left icon name (Ionicons) */
  icon?: keyof typeof Ionicons.glyphMap;
  /** Icon position */
  iconPosition?: 'left' | 'right';
  /** Loading state */
  loading?: boolean;
  /** Full width */
  fullWidth?: boolean;
}

// =============================================================================
// CONSTANTS
// =============================================================================

const VARIANT_STYLES = {
  primary: {
    background: colors.primary,
    backgroundPressed: colors.primaryDark,
    text: colors.text,
    border: 'transparent',
  },
  secondary: {
    background: colors.surface,
    backgroundPressed: colors.surfaceElevated,
    text: colors.text,
    border: colors.border,
  },
  ghost: {
    background: 'transparent',
    backgroundPressed: colors.surface,
    text: colors.text,
    border: 'transparent',
  },
  danger: {
    background: colors.error,
    backgroundPressed: colors.errorDark,
    text: colors.text,
    border: 'transparent',
  },
};

const SIZE_STYLES = {
  sm: {
    height: layout.buttonHeightSmall,
    paddingHorizontal: spacing.lg,
    iconSize: 16,
    textVariant: 'buttonSmall' as const,
  },
  md: {
    height: layout.buttonHeight,
    paddingHorizontal: spacing.xl,
    iconSize: 20,
    textVariant: 'button' as const,
  },
  lg: {
    height: layout.buttonHeightLarge,
    paddingHorizontal: spacing.xxl,
    iconSize: 24,
    textVariant: 'button' as const,
  },
};

// =============================================================================
// COMPONENT
// =============================================================================

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  iconPosition = 'left',
  loading = false,
  fullWidth = false,
  disabled = false,
  style,
  ...props
}: ButtonProps) {
  const variantStyle = VARIANT_STYLES[variant];
  const sizeStyle = SIZE_STYLES[size];
  
  const isDisabled = disabled || loading;

  const renderIcon = () => {
    if (loading) {
      return (
        <ActivityIndicator
          size="small"
          color={variantStyle.text}
          style={iconPosition === 'left' ? styles.iconLeft : styles.iconRight}
        />
      );
    }
    
    if (icon) {
      return (
        <Ionicons
          name={icon}
          size={sizeStyle.iconSize}
          color={variantStyle.text}
          style={iconPosition === 'left' ? styles.iconLeft : styles.iconRight}
        />
      );
    }
    
    return null;
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: variantStyle.background,
          height: sizeStyle.height,
          paddingHorizontal: sizeStyle.paddingHorizontal,
          borderColor: variantStyle.border,
        },
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
      disabled={isDisabled}
      activeOpacity={0.8}
      {...props}
    >
      <View style={styles.content}>
        {iconPosition === 'left' && renderIcon()}
        
        {children && (
          <Text
            variant={sizeStyle.textVariant}
            color={variantStyle.text}
            style={isDisabled ? styles.disabledText : undefined}
          >
            {children}
          </Text>
        )}
        
        {iconPosition === 'right' && renderIcon()}
      </View>
    </TouchableOpacity>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.md,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 0.7,
  },
  iconLeft: {
    marginRight: spacing.sm,
  },
  iconRight: {
    marginLeft: spacing.sm,
  },
});

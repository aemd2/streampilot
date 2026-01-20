/**
 * Switch Component
 * 
 * Toggle switch with label and optional description.
 * 
 * @example
 * <Switch
 *   label="Enable notifications"
 *   value={enabled}
 *   onValueChange={setEnabled}
 * />
 */

import React from 'react';
import {
  View,
  Switch as RNSwitch,
  SwitchProps as RNSwitchProps,
  StyleSheet,
  Platform,
} from 'react-native';

import { colors, spacing } from '@/constants';
import { Text } from './Text';

// =============================================================================
// TYPES
// =============================================================================

interface SwitchProps extends Omit<RNSwitchProps, 'trackColor' | 'thumbColor'> {
  /** Label text */
  label?: string;
  /** Description text */
  description?: string;
}

// =============================================================================
// COMPONENT
// =============================================================================

export function Switch({
  label,
  description,
  value,
  onValueChange,
  disabled,
  ...props
}: SwitchProps) {
  return (
    <View style={styles.container}>
      {/* Text */}
      {(label || description) && (
        <View style={styles.textContainer}>
          {label && (
            <Text
              variant="body"
              color={disabled ? 'textDisabled' : 'text'}
            >
              {label}
            </Text>
          )}
          {description && (
            <Text
              variant="bodySmall"
              color={disabled ? 'textDisabled' : 'textMuted'}
              style={styles.description}
            >
              {description}
            </Text>
          )}
        </View>
      )}

      {/* Switch */}
      <RNSwitch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{
          false: colors.surfaceElevated,
          true: colors.primary,
        }}
        thumbColor={Platform.OS === 'android' ? colors.text : undefined}
        ios_backgroundColor={colors.surfaceElevated}
        {...props}
      />
    </View>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  textContainer: {
    flex: 1,
    marginRight: spacing.md,
  },
  description: {
    marginTop: spacing.xxs,
  },
});

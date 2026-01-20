/**
 * ListItem Component
 * 
 * Pressable list row with icon, title, subtitle, and chevron.
 * 
 * @example
 * <ListItem
 *   title="Product Settings"
 *   subtitle="Manage your products"
 *   leftIcon="cube-outline"
 *   onPress={handlePress}
 * />
 */

import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, layout } from '@/constants';
import { Text } from './Text';

// =============================================================================
// TYPES
// =============================================================================

interface ListItemProps {
  /** Primary title */
  title: string;
  /** Secondary subtitle */
  subtitle?: string;
  /** Left icon (Ionicons name) */
  leftIcon?: keyof typeof Ionicons.glyphMap;
  /** Right element (custom component) */
  rightElement?: React.ReactNode;
  /** Show chevron arrow */
  showChevron?: boolean;
  /** Press handler */
  onPress?: () => void;
  /** Disabled state */
  disabled?: boolean;
}

// =============================================================================
// COMPONENT
// =============================================================================

export function ListItem({
  title,
  subtitle,
  leftIcon,
  rightElement,
  showChevron = false,
  onPress,
  disabled = false,
}: ListItemProps) {
  const content = (
    <>
      {/* Left Icon */}
      {leftIcon && (
        <View style={styles.iconContainer}>
          <Ionicons
            name={leftIcon}
            size={24}
            color={disabled ? colors.textDisabled : colors.textSecondary}
          />
        </View>
      )}

      {/* Text Content */}
      <View style={styles.textContainer}>
        <Text
          variant="body"
          color={disabled ? 'textDisabled' : 'text'}
        >
          {title}
        </Text>
        {subtitle && (
          <Text
            variant="bodySmall"
            color={disabled ? 'textDisabled' : 'textMuted'}
            style={styles.subtitle}
          >
            {subtitle}
          </Text>
        )}
      </View>

      {/* Right Element */}
      {rightElement && (
        <View style={styles.rightElement}>
          {rightElement}
        </View>
      )}

      {/* Chevron */}
      {showChevron && (
        <Ionicons
          name="chevron-forward"
          size={20}
          color={colors.textMuted}
          style={styles.chevron}
        />
      )}
    </>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        style={styles.container}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.7}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return <View style={styles.container}>{content}</View>;
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: layout.listItemHeight,
    backgroundColor: colors.surface,
  },
  iconContainer: {
    width: 40,
    alignItems: 'center',
    marginRight: spacing.md,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  subtitle: {
    marginTop: spacing.xxs,
  },
  rightElement: {
    marginLeft: spacing.md,
  },
  chevron: {
    marginLeft: spacing.sm,
  },
});

/**
 * EmptyState Component
 * 
 * Placeholder for empty lists or error states.
 * 
 * @example
 * <EmptyState
 *   icon="cube-outline"
 *   title="No products yet"
 *   description="Add your first product to get started"
 *   actionLabel="Add Product"
 *   onAction={handleAddProduct}
 * />
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing } from '@/constants';
import { Text } from './Text';
import { Button } from './Button';

// =============================================================================
// TYPES
// =============================================================================

interface EmptyStateProps {
  /** Icon name (Ionicons) */
  icon?: keyof typeof Ionicons.glyphMap;
  /** Title text */
  title: string;
  /** Description text */
  description?: string;
  /** Action button label */
  actionLabel?: string;
  /** Action button handler */
  onAction?: () => void;
  /** Secondary action label */
  secondaryActionLabel?: string;
  /** Secondary action handler */
  onSecondaryAction?: () => void;
}

// =============================================================================
// COMPONENT
// =============================================================================

export function EmptyState({
  icon = 'folder-open-outline',
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      {/* Icon */}
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon}
          size={64}
          color={colors.textMuted}
        />
      </View>

      {/* Title */}
      <Text variant="h3" center style={styles.title}>
        {title}
      </Text>

      {/* Description */}
      {description && (
        <Text
          variant="body"
          color="textMuted"
          center
          style={styles.description}
        >
          {description}
        </Text>
      )}

      {/* Actions */}
      {(actionLabel || secondaryActionLabel) && (
        <View style={styles.actions}>
          {actionLabel && onAction && (
            <Button variant="primary" onPress={onAction}>
              {actionLabel}
            </Button>
          )}
          {secondaryActionLabel && onSecondaryAction && (
            <Button
              variant="ghost"
              onPress={onSecondaryAction}
              style={styles.secondaryButton}
            >
              {secondaryActionLabel}
            </Button>
          )}
        </View>
      )}
    </View>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xxl,
  },
  iconContainer: {
    marginBottom: spacing.lg,
    opacity: 0.5,
  },
  title: {
    marginBottom: spacing.sm,
  },
  description: {
    marginBottom: spacing.xl,
    maxWidth: 280,
  },
  actions: {
    alignItems: 'center',
  },
  secondaryButton: {
    marginTop: spacing.sm,
  },
});

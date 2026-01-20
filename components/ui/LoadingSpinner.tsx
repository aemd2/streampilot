/**
 * LoadingSpinner Component
 * 
 * Consistent loading indicator with optional message.
 * 
 * @example
 * <LoadingSpinner />
 * <LoadingSpinner message="Loading products..." />
 * <LoadingSpinner fullScreen />
 */

import React from 'react';
import {
  View,
  ActivityIndicator,
  StyleSheet,
  Modal,
} from 'react-native';

import { colors, spacing } from '@/constants';
import { Text } from './Text';

// =============================================================================
// TYPES
// =============================================================================

interface LoadingSpinnerProps {
  /** Loading message */
  message?: string;
  /** Spinner size */
  size?: 'small' | 'large';
  /** Spinner color */
  color?: string;
  /** Full screen overlay */
  fullScreen?: boolean;
}

// =============================================================================
// COMPONENT
// =============================================================================

export function LoadingSpinner({
  message,
  size = 'large',
  color = colors.primary,
  fullScreen = false,
}: LoadingSpinnerProps) {
  const content = (
    <View style={[styles.container, fullScreen && styles.fullScreenContent]}>
      <ActivityIndicator size={size} color={color} />
      {message && (
        <Text
          variant="bodySmall"
          color="textMuted"
          style={styles.message}
        >
          {message}
        </Text>
      )}
    </View>
  );

  if (fullScreen) {
    return (
      <Modal transparent visible animationType="fade">
        <View style={styles.fullScreenOverlay}>
          {content}
        </View>
      </Modal>
    );
  }

  return content;
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  message: {
    marginTop: spacing.md,
    textAlign: 'center',
  },
  fullScreenOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenContent: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.xxl,
    minWidth: 150,
  },
});

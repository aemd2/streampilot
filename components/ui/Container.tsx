/**
 * Container Component
 * 
 * Screen wrapper with safe area, padding, and optional scroll.
 * 
 * @example
 * <Container>
 *   <Text>Screen content</Text>
 * </Container>
 * <Container scroll>
 *   <Text>Scrollable content</Text>
 * </Container>
 */

import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  ViewStyle,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing, layout } from '@/constants';

// =============================================================================
// TYPES
// =============================================================================

interface ContainerProps {
  /** Enable scrolling */
  scroll?: boolean;
  /** Include safe area insets */
  safeArea?: boolean;
  /** Custom padding */
  padding?: number;
  /** Remove horizontal padding */
  noPaddingHorizontal?: boolean;
  /** Center content vertically */
  center?: boolean;
  /** Background color */
  backgroundColor?: string;
  /** Pull to refresh */
  refreshing?: boolean;
  /** Refresh handler */
  onRefresh?: () => void;
  /** Custom style */
  style?: ViewStyle;
  /** Children */
  children: React.ReactNode;
}

// =============================================================================
// COMPONENT
// =============================================================================

export function Container({
  scroll = false,
  safeArea = true,
  padding,
  noPaddingHorizontal = false,
  center = false,
  backgroundColor = colors.background,
  refreshing,
  onRefresh,
  style,
  children,
}: ContainerProps) {
  // Calculate padding
  const horizontalPadding = noPaddingHorizontal ? 0 : (padding ?? layout.screenPaddingHorizontal);
  const verticalPadding = padding ?? layout.screenPaddingVertical;

  // Content style
  const contentStyle: ViewStyle = {
    paddingHorizontal: horizontalPadding,
    paddingVertical: verticalPadding,
    ...(center && {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    }),
  };

  // Render content
  const renderContent = () => {
    if (scroll) {
      return (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[contentStyle, styles.scrollContent, style]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          refreshControl={
            onRefresh ? (
              <RefreshControl
                refreshing={refreshing ?? false}
                onRefresh={onRefresh}
                tintColor={colors.primary}
                colors={[colors.primary]}
              />
            ) : undefined
          }
        >
          {children}
        </ScrollView>
      );
    }

    return (
      <View style={[styles.content, contentStyle, style]}>
        {children}
      </View>
    );
  };

  // Wrap in SafeAreaView if needed
  if (safeArea) {
    return (
      <SafeAreaView
        style={[styles.safeArea, { backgroundColor }]}
        edges={['top', 'left', 'right']}
      >
        {renderContent()}
      </SafeAreaView>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor }]}>
      {renderContent()}
    </View>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});

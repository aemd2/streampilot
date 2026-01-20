/**
 * Avatar Component
 * 
 * User avatar with image or initials fallback.
 * 
 * @example
 * <Avatar source={{ uri: user.avatarUrl }} />
 * <Avatar name="John Doe" size="lg" />
 */

import React from 'react';
import {
  View,
  Image,
  ImageSourcePropType,
  StyleSheet,
} from 'react-native';

import { colors, radius, layout, fontSize, fontFamily } from '@/constants';
import { Text } from './Text';
import { AvatarSize } from '@/types';

// =============================================================================
// TYPES
// =============================================================================

interface AvatarProps {
  /** Image source */
  source?: ImageSourcePropType;
  /** Name for initials fallback */
  name?: string;
  /** Size */
  size?: AvatarSize;
}

// =============================================================================
// CONSTANTS
// =============================================================================

const SIZE_MAP: Record<AvatarSize, number> = {
  xs: layout.avatarSizeXs,
  sm: layout.avatarSizeSm,
  md: layout.avatarSizeMd,
  lg: layout.avatarSizeLg,
  xl: layout.avatarSizeXl,
  xxl: layout.avatarSizeXxl,
};

const FONT_SIZE_MAP: Record<AvatarSize, number> = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 20,
  xl: 28,
  xxl: 40,
};

// =============================================================================
// HELPERS
// =============================================================================

/**
 * Get initials from name
 */
function getInitials(name: string): string {
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

/**
 * Generate consistent color from string
 */
function getColorFromString(str: string): string {
  const colors = [
    '#6366F1', // indigo
    '#EC4899', // pink
    '#22C55E', // green
    '#F59E0B', // amber
    '#3B82F6', // blue
    '#8B5CF6', // violet
    '#14B8A6', // teal
    '#F97316', // orange
  ];
  
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  return colors[Math.abs(hash) % colors.length];
}

// =============================================================================
// COMPONENT
// =============================================================================

export function Avatar({
  source,
  name,
  size = 'md',
}: AvatarProps) {
  const avatarSize = SIZE_MAP[size];
  const initials = name ? getInitials(name) : '?';
  const backgroundColor = name ? getColorFromString(name) : colors.surfaceElevated;

  // If source is provided and valid, show image
  if (source) {
    return (
      <Image
        source={source}
        style={[
          styles.avatar,
          {
            width: avatarSize,
            height: avatarSize,
            borderRadius: avatarSize / 2,
          },
        ]}
      />
    );
  }

  // Otherwise show initials
  return (
    <View
      style={[
        styles.avatar,
        styles.initialsContainer,
        {
          width: avatarSize,
          height: avatarSize,
          borderRadius: avatarSize / 2,
          backgroundColor,
        },
      ]}
    >
      <Text
        style={[
          styles.initials,
          { fontSize: FONT_SIZE_MAP[size] },
        ]}
      >
        {initials}
      </Text>
    </View>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: colors.surfaceElevated,
  },
  initialsContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    color: colors.text,
    fontFamily: fontFamily.semiBold,
  },
});

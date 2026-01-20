/**
 * Stream Pilot - Layout Constants
 * 
 * This file contains layout-related constants like screen padding,
 * component heights, and max widths.
 * 
 * Usage:
 * import { layout } from '@/constants/layout';
 */

import { Dimensions, Platform } from 'react-native';

// Get screen dimensions
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// =============================================================================
// SCREEN DIMENSIONS
// =============================================================================

export const screen = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
  
  // Useful breakpoints
  isSmall: SCREEN_WIDTH < 375,
  isMedium: SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414,
  isLarge: SCREEN_WIDTH >= 414,
} as const;


// =============================================================================
// LAYOUT CONSTANTS
// =============================================================================

export const layout = {
  // Screen padding
  screenPaddingHorizontal: 16,
  screenPaddingVertical: 24,
  screenPaddingTop: Platform.OS === 'ios' ? 0 : 24, // SafeAreaView handles iOS
  
  // Max content width (for tablets/web)
  maxContentWidth: 500,
  maxModalWidth: 400,
  
  // Header
  headerHeight: 56,
  headerPaddingHorizontal: 16,
  
  // Tab bar
  tabBarHeight: Platform.OS === 'ios' ? 84 : 64, // Accounts for safe area
  tabBarIconSize: 24,
  
  // Bottom sheet
  bottomSheetHandleHeight: 24,
  bottomSheetMaxHeight: SCREEN_HEIGHT * 0.9,
  
  // Input fields
  inputHeight: 48,
  inputHeightSmall: 40,
  inputHeightLarge: 56,
  
  // Buttons
  buttonHeight: 48,
  buttonHeightSmall: 36,
  buttonHeightLarge: 56,
  
  // Avatar sizes
  avatarSizeXs: 24,
  avatarSizeSm: 32,
  avatarSizeMd: 40,
  avatarSizeLg: 56,
  avatarSizeXl: 80,
  avatarSizeXxl: 120,
  
  // Icon sizes
  iconSizeXs: 16,
  iconSizeSm: 20,
  iconSizeMd: 24,
  iconSizeLg: 32,
  iconSizeXl: 48,
  
  // Card
  cardMinHeight: 80,
  
  // List items
  listItemHeight: 56,
  listItemHeightCompact: 44,
  listItemHeightLarge: 72,
  
  // Modal
  modalPadding: 24,
  
  // Toast
  toastWidth: SCREEN_WIDTH - 32,
  toastMaxWidth: 400,
  
  // Badge
  badgeSize: 20,
  badgeSizeSmall: 16,
  badgeSizeLarge: 24,
  
  // Divider
  dividerHeight: 1,
  dividerHeightThick: 2,
  
  // Border widths
  borderWidth: 1,
  borderWidthThick: 2,
  borderWidthFocus: 2,
} as const;


// =============================================================================
// HIT SLOP
// =============================================================================
// Increase touch target for small elements (accessibility)

export const hitSlop = {
  small: { top: 8, bottom: 8, left: 8, right: 8 },
  medium: { top: 12, bottom: 12, left: 12, right: 12 },
  large: { top: 16, bottom: 16, left: 16, right: 16 },
} as const;


// =============================================================================
// Z-INDEX
// =============================================================================
// Consistent z-index scale for layering

export const zIndex = {
  base: 0,
  dropdown: 100,
  sticky: 200,
  fixed: 300,
  modalBackdrop: 400,
  modal: 500,
  popover: 600,
  tooltip: 700,
  toast: 800,
} as const;


// =============================================================================
// TYPE EXPORTS
// =============================================================================

export type LayoutKey = keyof typeof layout;

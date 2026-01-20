/**
 * Stream Pilot - Constants Index
 * 
 * Re-exports all constants for easy importing.
 * 
 * Usage:
 * import { colors, spacing, radius } from '@/constants';
 */

// Colors
export { colors, palette } from './colors';
export type { PaletteColor, SemanticColor } from './colors';

// Typography
export { 
  fontFamily, 
  fontSize, 
  fontWeight, 
  lineHeight, 
  letterSpacing, 
  textStyles 
} from './typography';
export type { FontFamily, FontSize, TextStyleName } from './typography';

// Spacing
export { spacing, gap, componentSpacing } from './spacing';
export type { SpacingSize, GapSize } from './spacing';

// Border Radius
export { radius, componentRadius } from './radius';
export type { RadiusSize } from './radius';

// Shadows
export { shadows, componentShadows, glows } from './shadows';
export type { ShadowSize } from './shadows';

// Layout
export { screen, layout, hitSlop, zIndex } from './layout';
export type { LayoutKey } from './layout';


// =============================================================================
// CONFIG
// =============================================================================
// App configuration (API URLs, keys, etc.)

export { config } from './config';

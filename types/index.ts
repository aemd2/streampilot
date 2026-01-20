/**
 * Types Index
 * 
 * Re-exports all types for easy importing.
 */

export * from './database';

// =============================================================================
// COMMON TYPES
// =============================================================================

/**
 * Generic async state for data fetching
 */
export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Pagination params
 */
export interface PaginationParams {
  page: number;
  limit: number;
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// =============================================================================
// NAVIGATION TYPES
// =============================================================================

/**
 * Route params for product screens
 */
export interface ProductRouteParams {
  id: string;
}

/**
 * Route params for FAQ screens
 */
export interface FAQRouteParams {
  id: string;
}

// =============================================================================
// FORM TYPES
// =============================================================================

/**
 * Product form data
 */
export interface ProductFormData {
  name: string;
  description: string;
  price: string;
  sizeInfo: string;
  shippingInfo: string;
  inStock: boolean;
  productUrl: string;
  imageUrl: string;
  category: string;
}

/**
 * FAQ form data
 */
export interface FAQFormData {
  questionPattern: string;
  answerTemplate: string;
  relatedProductId: string | null;
}

/**
 * Profile form data
 */
export interface ProfileFormData {
  displayName: string;
  avatarUrl: string;
}

/**
 * AI Persona form data
 */
export interface AiPersonaFormData {
  tone: 'friendly' | 'professional' | 'casual' | 'enthusiastic';
  greeting: string;
  emojiUsage: boolean;
  responseStyle: 'conversational' | 'concise' | 'detailed';
}

// =============================================================================
// STREAM TYPES
// =============================================================================

/**
 * Mock chat message (for demo mode)
 */
export interface ChatMessage {
  id: string;
  username: string;
  message: string;
  timestamp: Date;
  isQuestion: boolean;
}

/**
 * AI response suggestion
 */
export interface AiResponse {
  id: string;
  question: string;
  suggestedResponse: string;
  confidence: number;
  relatedProduct: string | null;
  timestamp: Date;
}

// =============================================================================
// COMPONENT PROP TYPES
// =============================================================================

/**
 * Common button variants
 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

/**
 * Common button sizes
 */
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * Badge variants
 */
export type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

/**
 * Text variants
 */
export type TextVariant = 
  | 'display'
  | 'h1' 
  | 'h2' 
  | 'h3' 
  | 'h4'
  | 'body' 
  | 'bodyMedium'
  | 'bodySemiBold'
  | 'bodySmall' 
  | 'bodySmallMedium'
  | 'caption'
  | 'captionMedium'
  | 'label'
  | 'button'
  | 'buttonSmall';

/**
 * Spacing sizes
 */
export type SpacingSize = 'none' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl';

/**
 * Avatar sizes
 */
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

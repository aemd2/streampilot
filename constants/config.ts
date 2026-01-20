/**
 * Stream Pilot - App Configuration
 * 
 * This file contains all configuration values for the app.
 * Environment-specific values should be loaded from env variables in production.
 */

// =============================================================================
// SUPABASE CONFIG
// =============================================================================

export const SUPABASE_URL = 'https://hjdfpzvumxhlolgfhwiq.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhqZGZwenZ1bXhobG9sZ2Zod2lxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg4OTcwMDgsImV4cCI6MjA4NDQ3MzAwOH0.h1OQQ117ze84ZBQYfid8F1XoZF4Xe7_h8bkdJha-0S8';


// =============================================================================
// AI CONFIG (GROQ)
// =============================================================================

export const GROQ_MODEL = 'llama-3.1-70b-versatile';


// =============================================================================
// APP CONFIG
// =============================================================================

export const config = {
  // App info
  appName: 'Stream Pilot',
  appVersion: '1.0.0',
  
  // Supabase
  supabase: {
    url: SUPABASE_URL,
    anonKey: SUPABASE_ANON_KEY,
  },
  
  // AI
  ai: {
    model: GROQ_MODEL,
    maxTokens: 500,
    temperature: 0.7,
  },
  
  // Feature flags
  features: {
    enableMockChat: true,      // Use mock chat instead of real TikTok integration
    enableAnalytics: false,    // Analytics tracking
    enablePushNotifications: false,
  },
  
  // Limits (based on subscription)
  limits: {
    free: {
      aiResponsesPerMonth: 50,
      productsLimit: 10,
    },
    starter: {
      aiResponsesPerMonth: 500,
      productsLimit: 50,
    },
    pro: {
      aiResponsesPerMonth: 2000,
      productsLimit: null, // unlimited
    },
    business: {
      aiResponsesPerMonth: 10000,
      productsLimit: null, // unlimited
    },
  },
  
  // Timeouts (in milliseconds)
  timeouts: {
    apiRequest: 30000,       // 30 seconds
    aiResponse: 60000,       // 60 seconds for AI
    sessionRefresh: 3600000, // 1 hour
  },
  
  // Pagination
  pagination: {
    defaultPageSize: 20,
    maxPageSize: 100,
  },
} as const;


// =============================================================================
// TYPE EXPORTS
// =============================================================================

export type Config = typeof config;
export type SubscriptionTier = keyof typeof config.limits;

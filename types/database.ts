/**
 * Database Types
 * 
 * TypeScript types for Supabase database tables.
 * Generated based on the actual database schema.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          display_name: string | null;
          avatar_url: string | null;
          ai_persona: AiPersona;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          display_name?: string | null;
          avatar_url?: string | null;
          ai_persona?: AiPersona;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          display_name?: string | null;
          avatar_url?: string | null;
          ai_persona?: AiPersona;
          created_at?: string;
          updated_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string | null;
          price: number;
          size_info: string | null;
          shipping_info: string | null;
          in_stock: boolean;
          product_url: string | null;
          image_url: string | null;
          category: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          description?: string | null;
          price?: number;
          size_info?: string | null;
          shipping_info?: string | null;
          in_stock?: boolean;
          product_url?: string | null;
          image_url?: string | null;
          category?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          description?: string | null;
          price?: number;
          size_info?: string | null;
          shipping_info?: string | null;
          in_stock?: boolean;
          product_url?: string | null;
          image_url?: string | null;
          category?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      faqs: {
        Row: {
          id: string;
          user_id: string;
          question_pattern: string;
          answer_template: string;
          related_product_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          question_pattern: string;
          answer_template: string;
          related_product_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          question_pattern?: string;
          answer_template?: string;
          related_product_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      chat_sessions: {
        Row: {
          id: string;
          user_id: string;
          started_at: string;
          ended_at: string | null;
          questions_answered: number;
          messages_total: number;
        };
        Insert: {
          id?: string;
          user_id: string;
          started_at?: string;
          ended_at?: string | null;
          questions_answered?: number;
          messages_total?: number;
        };
        Update: {
          id?: string;
          user_id?: string;
          started_at?: string;
          ended_at?: string | null;
          questions_answered?: number;
          messages_total?: number;
        };
      };
      stream_settings: {
        Row: {
          id: string;
          user_id: string;
          tone: string;
          response_style: string;
          auto_respond: boolean;
          response_delay_ms: number;
        };
        Insert: {
          id?: string;
          user_id: string;
          tone?: string;
          response_style?: string;
          auto_respond?: boolean;
          response_delay_ms?: number;
        };
        Update: {
          id?: string;
          user_id?: string;
          tone?: string;
          response_style?: string;
          auto_respond?: boolean;
          response_delay_ms?: number;
        };
      };
      subscription_plans: {
        Row: {
          id: string;
          name: string;
          price_monthly: number;
          price_yearly: number;
          ai_responses_limit: number;
          products_limit: number | null;
          features: Json;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          price_monthly: number;
          price_yearly: number;
          ai_responses_limit: number;
          products_limit?: number | null;
          features?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          price_monthly?: number;
          price_yearly?: number;
          ai_responses_limit?: number;
          products_limit?: number | null;
          features?: Json;
          created_at?: string;
        };
      };
      user_subscriptions: {
        Row: {
          id: string;
          user_id: string;
          plan_id: string;
          stripe_customer_id: string | null;
          stripe_subscription_id: string | null;
          status: SubscriptionStatus;
          current_period_start: string;
          current_period_end: string;
          cancel_at_period_end: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          plan_id: string;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          status: SubscriptionStatus;
          current_period_start: string;
          current_period_end: string;
          cancel_at_period_end?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          plan_id?: string;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          status?: SubscriptionStatus;
          current_period_start?: string;
          current_period_end?: string;
          cancel_at_period_end?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      usage_records: {
        Row: {
          id: string;
          user_id: string;
          period_start: string;
          period_end: string;
          ai_responses_used: number;
          products_count: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          period_start: string;
          period_end: string;
          ai_responses_used?: number;
          products_count?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          period_start?: string;
          period_end?: string;
          ai_responses_used?: number;
          products_count?: number;
          created_at?: string;
        };
      };
    };
  };
}

// =============================================================================
// CUSTOM TYPES
// =============================================================================

export interface AiPersona {
  tone: 'friendly' | 'professional' | 'casual' | 'enthusiastic';
  greeting: string;
  emoji_usage: boolean;
  response_style: 'conversational' | 'concise' | 'detailed';
}

export type SubscriptionStatus = 'active' | 'canceled' | 'expired' | 'trial';

// =============================================================================
// TABLE TYPE ALIASES
// =============================================================================

export type User = Database['public']['Tables']['users']['Row'];
export type UserInsert = Database['public']['Tables']['users']['Insert'];
export type UserUpdate = Database['public']['Tables']['users']['Update'];

export type Product = Database['public']['Tables']['products']['Row'];
export type ProductInsert = Database['public']['Tables']['products']['Insert'];
export type ProductUpdate = Database['public']['Tables']['products']['Update'];

export type FAQ = Database['public']['Tables']['faqs']['Row'];
export type FAQInsert = Database['public']['Tables']['faqs']['Insert'];
export type FAQUpdate = Database['public']['Tables']['faqs']['Update'];

export type ChatSession = Database['public']['Tables']['chat_sessions']['Row'];
export type StreamSettings = Database['public']['Tables']['stream_settings']['Row'];
export type SubscriptionPlan = Database['public']['Tables']['subscription_plans']['Row'];
export type UserSubscription = Database['public']['Tables']['user_subscriptions']['Row'];
export type UsageRecord = Database['public']['Tables']['usage_records']['Row'];

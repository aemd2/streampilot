/**
 * Auth Store
 * 
 * Zustand store for authentication state management.
 */

import { create } from 'zustand';
import { Session, User } from '@supabase/supabase-js';

import { supabase } from '@/lib/supabase';
import { User as DBUser } from '@/types';

// =============================================================================
// TYPES
// =============================================================================

interface AuthState {
  // State
  user: User | null;
  session: Session | null;
  profile: DBUser | null;
  loading: boolean;
  initialized: boolean;

  // Actions
  setUser: (user: User | null) => void;
  setSession: (session: Session | null) => void;
  setProfile: (profile: DBUser | null) => void;
  setLoading: (loading: boolean) => void;
  setInitialized: (initialized: boolean) => void;
  
  // Auth methods
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  signOut: () => Promise<void>;
  fetchProfile: () => Promise<void>;
  
  // Reset
  reset: () => void;
}

// =============================================================================
// INITIAL STATE
// =============================================================================

const initialState = {
  user: null,
  session: null,
  profile: null,
  loading: true,
  initialized: false,
};

// =============================================================================
// STORE
// =============================================================================

export const useAuthStore = create<AuthState>((set, get) => ({
  ...initialState,

  // Setters
  setUser: (user) => set({ user }),
  setSession: (session) => set({ session }),
  setProfile: (profile) => set({ profile }),
  setLoading: (loading) => set({ loading }),
  setInitialized: (initialized) => set({ initialized }),

  // Sign In
  signIn: async (email, password) => {
    console.log('[AuthStore] signIn starting...');
    set({ loading: true });
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error('[AuthStore] signIn error:', error.message);
        throw error;
      }

      console.log('[AuthStore] signIn success:', data.user?.id);
      set({
        user: data.user,
        session: data.session,
      });

      // Fetch profile after sign in
      await get().fetchProfile();
    } finally {
      set({ loading: false });
    }
  },

  // Sign Up
  signUp: async (email, password, displayName) => {
    console.log('[AuthStore] signUp starting...');
    set({ loading: true });
    
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            display_name: displayName,
          },
        },
      });

      if (error) {
        console.error('[AuthStore] signUp error:', error.message);
        throw error;
      }

      console.log('[AuthStore] signUp success:', data.user?.id);
      
      // If email confirmation is disabled, user is logged in immediately
      if (data.session) {
        set({
          user: data.user,
          session: data.session,
        });
        
        // Create user profile
        if (data.user) {
          const { error: profileError } = await supabase
            .from('users')
            .insert({
              id: data.user.id,
              email: data.user.email!,
              display_name: displayName,
            });
            
          if (profileError) {
            console.error('[AuthStore] profile creation error:', profileError.message);
          }
        }
        
        await get().fetchProfile();
      }
    } finally {
      set({ loading: false });
    }
  },

  // Sign Out
  signOut: async () => {
    console.log('[AuthStore] signOut starting...');
    set({ loading: true });
    
    try {
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        console.error('[AuthStore] signOut error:', error.message);
        throw error;
      }

      console.log('[AuthStore] signOut success');
      get().reset();
    } finally {
      set({ loading: false });
    }
  },

  // Fetch Profile
  fetchProfile: async () => {
    const { user } = get();
    if (!user) {
      console.log('[AuthStore] fetchProfile: no user');
      return;
    }

    console.log('[AuthStore] fetchProfile starting...');
    
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) {
        // Profile might not exist yet
        if (error.code === 'PGRST116') {
          console.log('[AuthStore] profile not found, may need to create');
          return;
        }
        console.error('[AuthStore] fetchProfile error:', error.message);
        throw error;
      }

      console.log('[AuthStore] fetchProfile success');
      set({ profile: data });
    } catch (err) {
      console.error('[AuthStore] fetchProfile unexpected error:', err);
    }
  },

  // Reset
  reset: () => {
    console.log('[AuthStore] reset');
    set({
      user: null,
      session: null,
      profile: null,
      loading: false,
    });
  },
}));

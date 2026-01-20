/**
 * useAuth Hook
 * 
 * Hook for accessing authentication state and methods.
 * Handles auth state changes and session management.
 * 
 * Usage:
 * const { user, session, signIn, signOut, loading } = useAuth();
 */

import { useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { supabase } from '@/lib/supabase';

// =============================================================================
// HOOK
// =============================================================================

export function useAuth() {
  const {
    user,
    session,
    profile,
    loading,
    initialized,
    setUser,
    setSession,
    setLoading,
    setInitialized,
    signIn,
    signUp,
    signOut,
    fetchProfile,
  } = useAuthStore();

  // Initialize auth state on mount
  useEffect(() => {
    console.log('[useAuth] initializing...');
    
    // Get initial session
    const initializeAuth = async () => {
      try {
        const { data: { session: currentSession }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('[useAuth] getSession error:', error.message);
        }
        
        if (currentSession) {
          console.log('[useAuth] found existing session');
          setSession(currentSession);
          setUser(currentSession.user);
          
          // Fetch profile
          await fetchProfile();
        } else {
          console.log('[useAuth] no existing session');
        }
      } catch (err) {
        console.error('[useAuth] initialization error:', err);
      } finally {
        setLoading(false);
        setInitialized(true);
      }
    };

    initializeAuth();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, newSession) => {
        console.log('[useAuth] auth state changed:', event);
        
        setSession(newSession);
        setUser(newSession?.user ?? null);

        if (event === 'SIGNED_IN' && newSession?.user) {
          await fetchProfile();
        }

        if (event === 'SIGNED_OUT') {
          useAuthStore.getState().reset();
        }
      }
    );

    // Cleanup subscription
    return () => {
      console.log('[useAuth] cleanup');
      subscription.unsubscribe();
    };
  }, []);

  return {
    // State
    user,
    session,
    profile,
    loading,
    initialized,
    isAuthenticated: !!session,

    // Methods
    signIn,
    signUp,
    signOut,
    fetchProfile,
  };
}

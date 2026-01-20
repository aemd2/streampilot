/**
 * Index Screen
 * 
 * Entry point that redirects based on auth state.
 */

import { Redirect } from 'expo-router';

import { useAuth } from '@/hooks/useAuth';
import { LoadingSpinner } from '@/components/ui';

export default function Index() {
  const { isAuthenticated, initialized, loading } = useAuth();

  console.log('[Index] render:', { isAuthenticated, initialized, loading });

  // Show loading while checking auth
  if (!initialized || loading) {
    return <LoadingSpinner fullScreen message="Loading..." />;
  }

  // Redirect based on auth state
  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/(auth)/welcome" />;
}

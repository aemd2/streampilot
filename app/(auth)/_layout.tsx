/**
 * Auth Layout
 * 
 * Layout for authentication screens.
 * Redirects authenticated users to main app.
 */

import { Stack, Redirect } from 'expo-router';

import { colors } from '@/constants';
import { useAuth } from '@/hooks/useAuth';
import { LoadingSpinner } from '@/components/ui';

export default function AuthLayout() {
  const { isAuthenticated, initialized, loading } = useAuth();

  console.log('[AuthLayout] render:', { isAuthenticated, initialized, loading });

  // Show loading while checking auth
  if (!initialized || loading) {
    return <LoadingSpinner fullScreen message="Loading..." />;
  }

  // Redirect authenticated users to main app
  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="welcome" />
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
    </Stack>
  );
}

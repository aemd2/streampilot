/**
 * Root Layout
 * 
 * Sets up fonts, providers, and root navigation.
 * Handles auth state to redirect between auth and main app.
 */

import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { colors } from '@/constants';
import { useAuth } from '@/hooks/useAuth';
import { LoadingSpinner } from '@/components/ui';

// Keep splash screen visible while loading fonts
SplashScreen.preventAutoHideAsync();

// =============================================================================
// ROOT LAYOUT
// =============================================================================

export default function RootLayout() {
  // Load fonts
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  // Auth state
  const { initialized, loading } = useAuth();

  // Hide splash when ready
  useEffect(() => {
    if (fontsLoaded && initialized) {
      console.log('[RootLayout] hiding splash screen');
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, initialized]);

  // Show loading while fonts load
  if (!fontsLoaded && !fontError) {
    return null;
  }

  // Show loading while initializing auth
  if (!initialized || loading) {
    return (
      <SafeAreaProvider>
        <LoadingSpinner fullScreen message="Loading..." />
        <StatusBar style="light" />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'slide_from_right',
        }}
      >
        {/* Auth Screens */}
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        
        {/* Main App (Tabs) */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        
        {/* Stream Mode */}
        <Stack.Screen 
          name="stream" 
          options={{ 
            headerShown: false,
            presentation: 'fullScreenModal',
          }} 
        />
        
        {/* Not Found */}
        <Stack.Screen name="+not-found" />
      </Stack>
      
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}

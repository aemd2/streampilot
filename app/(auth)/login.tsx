/**
 * Login Screen
 * 
 * Email/password login with social options.
 */

import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { Container, Text, Button, Input, Spacer, Divider } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { colors, spacing } from '@/constants';

export default function LoginScreen() {
  const router = useRouter();
  const { signIn, loading } = useAuth();

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Validate form
  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle login
  const handleLogin = async () => {
    if (!validate()) return;

    try {
      console.log('[LoginScreen] attempting login...');
      await signIn(email, password);
      console.log('[LoginScreen] login successful');
      // Navigation handled by auth listener
    } catch (error: any) {
      console.error('[LoginScreen] login error:', error.message);
      Alert.alert(
        'Login Failed',
        error.message || 'Please check your credentials and try again.'
      );
    }
  };

  return (
    <Container scroll>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text variant="h1">Welcome back</Text>
          <Spacer size="sm" />
          <Text variant="body" color="textSecondary">
            Sign in to continue to Stream Pilot
          </Text>
        </View>

        <Spacer size="xxl" />

        {/* Form */}
        <View style={styles.form}>
          <Input
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            error={errors.email}
            leftIcon="mail-outline"
          />

          <Input
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={errors.password}
            leftIcon="lock-closed-outline"
          />

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotPassword}>
            <Text variant="bodySmall" color="primary">
              Forgot password?
            </Text>
          </TouchableOpacity>

          <Spacer size="lg" />

          {/* Login Button */}
          <Button
            variant="primary"
            fullWidth
            onPress={handleLogin}
            loading={loading}
          >
            Sign In
          </Button>
        </View>

        {/* Divider */}
        <Spacer size="xxl" />
        <Divider label="or continue with" />
        <Spacer size="xl" />

        {/* Social Buttons */}
        <View style={styles.socialButtons}>
          <Button
            variant="secondary"
            icon="logo-google"
            style={styles.socialButton}
            onPress={() => Alert.alert('Coming Soon', 'Google sign in will be available soon.')}
          >
            Google
          </Button>
          <Spacer size="md" horizontal />
          <Button
            variant="secondary"
            icon="logo-apple"
            style={styles.socialButton}
            onPress={() => Alert.alert('Coming Soon', 'Apple sign in will be available soon.')}
          >
            Apple
          </Button>
        </View>

        {/* Sign Up Link */}
        <Spacer size="xxl" />
        <View style={styles.signUpLink}>
          <Text variant="body" color="textMuted">
            Don't have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => router.replace('/(auth)/signup')}>
            <Text variant="bodyMedium" color="primary">
              Sign up
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Container>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  backButton: {
    marginBottom: spacing.lg,
  },
  header: {
    marginBottom: spacing.lg,
  },
  form: {
    gap: spacing.xs,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
  },
  socialButtons: {
    flexDirection: 'row',
  },
  socialButton: {
    flex: 1,
  },
  signUpLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

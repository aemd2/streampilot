/**
 * Sign Up Screen
 * 
 * New user registration.
 */

import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { Container, Text, Button, Input, Spacer, Divider } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { colors, spacing } from '@/constants';

export default function SignUpScreen() {
  const router = useRouter();
  const { signUp, loading } = useAuth();

  // Form state
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Validate form
  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!displayName.trim()) {
      newErrors.displayName = 'Name is required';
    }
    
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle sign up
  const handleSignUp = async () => {
    if (!validate()) return;

    try {
      console.log('[SignUpScreen] attempting sign up...');
      await signUp(email, password, displayName);
      console.log('[SignUpScreen] sign up successful');
      // Navigation handled by auth listener
    } catch (error: any) {
      console.error('[SignUpScreen] sign up error:', error.message);
      Alert.alert(
        'Sign Up Failed',
        error.message || 'Please try again.'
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
          <Text variant="h1">Create account</Text>
          <Spacer size="sm" />
          <Text variant="body" color="textSecondary">
            Join Stream Pilot and boost your live sales
          </Text>
        </View>

        <Spacer size="xl" />

        {/* Form */}
        <View style={styles.form}>
          <Input
            label="Your Name"
            placeholder="Enter your name"
            value={displayName}
            onChangeText={setDisplayName}
            autoCapitalize="words"
            error={errors.displayName}
            leftIcon="person-outline"
          />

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
            placeholder="Create a password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={errors.password}
            helper="At least 8 characters"
            leftIcon="lock-closed-outline"
          />

          <Input
            label="Confirm Password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            error={errors.confirmPassword}
            leftIcon="lock-closed-outline"
          />

          <Spacer size="lg" />

          {/* Sign Up Button */}
          <Button
            variant="primary"
            fullWidth
            onPress={handleSignUp}
            loading={loading}
          >
            Create Account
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
            onPress={() => Alert.alert('Coming Soon', 'Google sign up will be available soon.')}
          >
            Google
          </Button>
          <Spacer size="md" horizontal />
          <Button
            variant="secondary"
            icon="logo-apple"
            style={styles.socialButton}
            onPress={() => Alert.alert('Coming Soon', 'Apple sign up will be available soon.')}
          >
            Apple
          </Button>
        </View>

        {/* Login Link */}
        <Spacer size="xxl" />
        <View style={styles.loginLink}>
          <Text variant="body" color="textMuted">
            Already have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
            <Text variant="bodyMedium" color="primary">
              Sign in
            </Text>
          </TouchableOpacity>
        </View>

        {/* Terms */}
        <Spacer size="lg" />
        <Text variant="caption" color="textMuted" center>
          By creating an account, you agree to our{'\n'}
          <Text variant="caption" color="textSecondary">Terms of Service</Text> and{' '}
          <Text variant="caption" color="textSecondary">Privacy Policy</Text>
        </Text>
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
  socialButtons: {
    flexDirection: 'row',
  },
  socialButton: {
    flex: 1,
  },
  loginLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

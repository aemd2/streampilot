/**
 * Welcome Screen
 * 
 * App introduction with sign in / sign up options.
 */

import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

import { Container, Text, Button, Spacer } from '@/components/ui';
import { colors, spacing, palette } from '@/constants';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <Container safeArea={false}>
      {/* Background Gradient */}
      <LinearGradient
        colors={[palette.indigo900, colors.background]}
        style={styles.gradient}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.6 }}
      />

      <View style={styles.content}>
        {/* Logo / Branding */}
        <View style={styles.logoSection}>
          <View style={styles.logoContainer}>
            <Text variant="display" style={styles.logoText}>🎬</Text>
          </View>
          <Spacer size="lg" />
          <Text variant="h1" center>Stream Pilot</Text>
          <Spacer size="sm" />
          <Text variant="body" color="textSecondary" center>
            AI-powered chat assistant for{'\n'}live shopping sellers
          </Text>
        </View>

        {/* Features */}
        <View style={styles.featuresSection}>
          <FeatureItem
            emoji="💬"
            title="Smart Responses"
            description="AI suggests replies to viewer questions"
          />
          <FeatureItem
            emoji="📦"
            title="Product Catalog"
            description="Connect products for context-aware answers"
          />
          <FeatureItem
            emoji="⚡"
            title="Real-time"
            description="Never miss a question during live streams"
          />
        </View>

        {/* Actions */}
        <View style={styles.actionsSection}>
          <Button
            variant="primary"
            fullWidth
            onPress={() => router.push('/(auth)/signup')}
          >
            Get Started
          </Button>
          <Spacer size="md" />
          <Button
            variant="ghost"
            fullWidth
            onPress={() => router.push('/(auth)/login')}
          >
            I already have an account
          </Button>
        </View>
      </View>
    </Container>
  );
}

// =============================================================================
// FEATURE ITEM COMPONENT
// =============================================================================

interface FeatureItemProps {
  emoji: string;
  title: string;
  description: string;
}

function FeatureItem({ emoji, title, description }: FeatureItemProps) {
  return (
    <View style={styles.featureItem}>
      <Text style={styles.featureEmoji}>{emoji}</Text>
      <View style={styles.featureText}>
        <Text variant="bodyMedium">{title}</Text>
        <Text variant="bodySmall" color="textMuted">{description}</Text>
      </View>
    </View>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '60%',
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.section,
    paddingBottom: spacing.xxl,
    justifyContent: 'space-between',
  },
  logoSection: {
    alignItems: 'center',
    paddingTop: spacing.xxl,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 24,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 48,
  },
  featuresSection: {
    gap: spacing.lg,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 16,
  },
  featureEmoji: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  featureText: {
    flex: 1,
    gap: spacing.xxs,
  },
  actionsSection: {
    paddingTop: spacing.xl,
  },
});

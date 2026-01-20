/**
 * Dashboard Screen
 * 
 * Main dashboard with stats and quick actions.
 */

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import {
  Container,
  Text,
  Button,
  Card,
  Spacer,
  Avatar,
  Badge,
  LoadingSpinner,
} from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import { colors, spacing, radius } from '@/constants';

export default function DashboardScreen() {
  const router = useRouter();
  const { user, profile } = useAuth();

  // Stats state
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    productsCount: 0,
    faqsCount: 0,
    responsesUsed: 0,
    responsesLimit: 50,
  });

  // Fetch stats
  useEffect(() => {
    fetchStats();
  }, [user]);

  const fetchStats = async () => {
    if (!user) return;

    try {
      console.log('[Dashboard] fetching stats...');
      
      // Fetch products count
      const { count: productsCount } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);

      // Fetch FAQs count
      const { count: faqsCount } = await supabase
        .from('faqs')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);

      setStats({
        productsCount: productsCount || 0,
        faqsCount: faqsCount || 0,
        responsesUsed: 0, // TODO: Fetch from usage_records
        responsesLimit: 50, // Free tier
      });

      console.log('[Dashboard] stats fetched');
    } catch (error) {
      console.error('[Dashboard] fetch stats error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <LoadingSpinner message="Loading dashboard..." />
      </Container>
    );
  }

  return (
    <Container scroll>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text variant="bodySmall" color="textMuted">Welcome back,</Text>
          <Text variant="h2">{profile?.display_name || 'Seller'}</Text>
        </View>
        <Avatar name={profile?.display_name || 'U'} size="lg" />
      </View>

      <Spacer size="xl" />

      {/* Start Stream Button */}
      <TouchableOpacity
        style={styles.startStreamButton}
        onPress={() => router.push('/stream')}
        activeOpacity={0.9}
      >
        <View style={styles.startStreamContent}>
          <View style={styles.startStreamIcon}>
            <Ionicons name="radio" size={32} color={colors.text} />
          </View>
          <View style={styles.startStreamText}>
            <Text variant="h3">Start Live Stream</Text>
            <Text variant="bodySmall" color="textSecondary">
              Launch AI assistant for your stream
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={colors.textMuted} />
        </View>
      </TouchableOpacity>

      <Spacer size="xl" />

      {/* Stats Cards */}
      <Text variant="h3" style={styles.sectionTitle}>Your Stats</Text>
      <Spacer size="md" />

      <View style={styles.statsGrid}>
        <StatCard
          icon="cube-outline"
          label="Products"
          value={stats.productsCount}
          onPress={() => router.push('/(tabs)/products')}
        />
        <StatCard
          icon="chatbubbles-outline"
          label="FAQs"
          value={stats.faqsCount}
          onPress={() => router.push('/(tabs)/faqs')}
        />
        <StatCard
          icon="flash-outline"
          label="AI Responses"
          value={`${stats.responsesUsed}/${stats.responsesLimit}`}
          subtitle="this month"
        />
        <StatCard
          icon="trending-up-outline"
          label="Plan"
          value="Free"
          badge="Upgrade"
          onPress={() => router.push('/(tabs)/settings')}
        />
      </View>

      <Spacer size="xl" />

      {/* Quick Actions */}
      <Text variant="h3" style={styles.sectionTitle}>Quick Actions</Text>
      <Spacer size="md" />

      <View style={styles.quickActions}>
        <Button
          variant="secondary"
          icon="add-outline"
          onPress={() => router.push('/(tabs)/products')}
          style={styles.quickActionButton}
        >
          Add Product
        </Button>
        <Spacer size="md" horizontal />
        <Button
          variant="secondary"
          icon="help-outline"
          onPress={() => router.push('/(tabs)/faqs')}
          style={styles.quickActionButton}
        >
          Add FAQ
        </Button>
      </View>

      <Spacer size="xxl" />

      {/* Tips Card */}
      <Card variant="outlined">
        <View style={styles.tipHeader}>
          <Text style={styles.tipEmoji}>💡</Text>
          <Text variant="bodyMedium">Pro Tip</Text>
        </View>
        <Spacer size="sm" />
        <Text variant="bodySmall" color="textSecondary">
          Add your product catalog and FAQs before going live. The AI will use this information to generate accurate responses to viewer questions.
        </Text>
      </Card>
    </Container>
  );
}

// =============================================================================
// STAT CARD COMPONENT
// =============================================================================

interface StatCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string | number;
  subtitle?: string;
  badge?: string;
  onPress?: () => void;
}

function StatCard({ icon, label, value, subtitle, badge, onPress }: StatCardProps) {
  const content = (
    <>
      <View style={styles.statIcon}>
        <Ionicons name={icon} size={24} color={colors.primary} />
      </View>
      <Spacer size="sm" />
      <Text variant="caption" color="textMuted">{label}</Text>
      <Spacer size="xxs" />
      <View style={styles.statValueRow}>
        <Text variant="h2">{value}</Text>
        {badge && (
          <Badge variant="info" size="sm">{badge}</Badge>
        )}
      </View>
      {subtitle && (
        <Text variant="caption" color="textMuted">{subtitle}</Text>
      )}
    </>
  );

  if (onPress) {
    return (
      <TouchableOpacity style={styles.statCard} onPress={onPress} activeOpacity={0.8}>
        {content}
      </TouchableOpacity>
    );
  }

  return <View style={styles.statCard}>{content}</View>;
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    gap: spacing.xxs,
  },
  startStreamButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  startStreamContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  startStreamIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.primaryDark,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  startStreamText: {
    flex: 1,
    gap: spacing.xxs,
  },
  sectionTitle: {
    // No additional styles needed
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  statCard: {
    width: '47%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: colors.primaryMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  quickActions: {
    flexDirection: 'row',
  },
  quickActionButton: {
    flex: 1,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  tipEmoji: {
    fontSize: 20,
  },
});

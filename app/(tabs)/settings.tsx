/**
 * Settings Screen
 * 
 * User profile, AI persona, and app settings.
 */

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import {
  Container,
  Text,
  Button,
  Card,
  Spacer,
  Avatar,
  ListItem,
  Divider,
  Modal,
  Input,
  Switch,
  Badge,
  LoadingSpinner,
} from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import { colors, spacing, radius } from '@/constants';
import { StreamSettings } from '@/types';

export default function SettingsScreen() {
  const router = useRouter();
  const { user, profile, signOut, loading: authLoading, fetchProfile } = useAuth();

  // State
  const [loading, setLoading] = useState(true);
  const [streamSettings, setStreamSettings] = useState<StreamSettings | null>(null);
  
  // Profile modal
  const [profileModalVisible, setProfileModalVisible] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [saving, setSaving] = useState(false);

  // AI Settings modal
  const [aiModalVisible, setAiModalVisible] = useState(false);
  const [tone, setTone] = useState('friendly');
  const [autoRespond, setAutoRespond] = useState(false);

  // Fetch settings
  useEffect(() => {
    fetchSettings();
  }, [user]);

  const fetchSettings = async () => {
    if (!user) return;

    try {
      console.log('[Settings] fetching stream settings...');
      const { data, error } = await supabase
        .from('stream_settings')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      if (data) {
        setStreamSettings(data);
        setTone(data.tone);
        setAutoRespond(data.auto_respond);
      }

      console.log('[Settings] settings fetched');
    } catch (error: any) {
      console.error('[Settings] fetch error:', error.message);
    } finally {
      setLoading(false);
    }
  };

  // Open profile modal
  const openProfileModal = () => {
    setDisplayName(profile?.display_name || '');
    setProfileModalVisible(true);
  };

  // Save profile
  const saveProfile = async () => {
    if (!displayName.trim()) {
      Alert.alert('Error', 'Name is required');
      return;
    }

    setSaving(true);

    try {
      console.log('[Settings] updating profile...');
      const { error } = await supabase
        .from('users')
        .update({
          display_name: displayName.trim(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', user!.id);

      if (error) throw error;

      console.log('[Settings] profile updated');
      setProfileModalVisible(false);
      fetchProfile();
    } catch (error: any) {
      console.error('[Settings] profile update error:', error.message);
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  // Save AI settings
  const saveAiSettings = async () => {
    setSaving(true);

    try {
      console.log('[Settings] updating AI settings...');
      
      const settingsData = {
        user_id: user!.id,
        tone,
        auto_respond: autoRespond,
      };

      if (streamSettings) {
        // Update existing
        const { error } = await supabase
          .from('stream_settings')
          .update(settingsData)
          .eq('id', streamSettings.id);

        if (error) throw error;
      } else {
        // Create new
        const { error } = await supabase
          .from('stream_settings')
          .insert(settingsData);

        if (error) throw error;
      }

      console.log('[Settings] AI settings updated');
      setAiModalVisible(false);
      fetchSettings();
    } catch (error: any) {
      console.error('[Settings] AI settings update error:', error.message);
      Alert.alert('Error', 'Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  // Handle sign out
  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
            } catch (error: any) {
              Alert.alert('Error', 'Failed to sign out');
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <Container>
        <LoadingSpinner message="Loading settings..." />
      </Container>
    );
  }

  return (
    <Container scroll>
      {/* Header */}
      <Text variant="h1">Settings</Text>
      <Spacer size="xl" />

      {/* Profile Section */}
      <Card onPress={openProfileModal}>
        <View style={styles.profileRow}>
          <Avatar name={profile?.display_name || 'U'} size="lg" />
          <View style={styles.profileInfo}>
            <Text variant="h3">{profile?.display_name || 'User'}</Text>
            <Text variant="bodySmall" color="textMuted">{user?.email}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        </View>
      </Card>

      <Spacer size="xl" />

      {/* Subscription */}
      <Text variant="h3" style={styles.sectionTitle}>Subscription</Text>
      <Spacer size="md" />
      <Card>
        <View style={styles.subscriptionRow}>
          <View style={styles.planInfo}>
            <Badge variant="info">Free Plan</Badge>
            <Spacer size="sm" />
            <Text variant="body">50 AI responses/month</Text>
            <Text variant="bodySmall" color="textMuted">10 products max</Text>
          </View>
          <Button variant="primary" size="sm">
            Upgrade
          </Button>
        </View>
      </Card>

      <Spacer size="xl" />

      {/* AI Settings */}
      <Text variant="h3" style={styles.sectionTitle}>AI Assistant</Text>
      <Spacer size="md" />
      <Card padding="none">
        <ListItem
          title="Response Tone"
          subtitle={tone.charAt(0).toUpperCase() + tone.slice(1)}
          leftIcon="happy-outline"
          showChevron
          onPress={() => setAiModalVisible(true)}
        />
        <Divider spacing="none" />
        <ListItem
          title="Auto-respond"
          subtitle={autoRespond ? 'Enabled' : 'Disabled'}
          leftIcon="flash-outline"
          rightElement={
            <Switch
              value={autoRespond}
              onValueChange={(value) => {
                setAutoRespond(value);
                // Auto-save
                saveAiSettings();
              }}
            />
          }
        />
      </Card>

      <Spacer size="xl" />

      {/* App Settings */}
      <Text variant="h3" style={styles.sectionTitle}>App</Text>
      <Spacer size="md" />
      <Card padding="none">
        <ListItem
          title="Help & Support"
          leftIcon="help-circle-outline"
          showChevron
          onPress={() => Alert.alert('Coming Soon', 'Help center coming soon!')}
        />
        <Divider spacing="none" />
        <ListItem
          title="Privacy Policy"
          leftIcon="shield-outline"
          showChevron
          onPress={() => Alert.alert('Coming Soon', 'Privacy policy coming soon!')}
        />
        <Divider spacing="none" />
        <ListItem
          title="Terms of Service"
          leftIcon="document-text-outline"
          showChevron
          onPress={() => Alert.alert('Coming Soon', 'Terms of service coming soon!')}
        />
      </Card>

      <Spacer size="xl" />

      {/* Sign Out */}
      <Button
        variant="danger"
        fullWidth
        icon="log-out-outline"
        onPress={handleSignOut}
        loading={authLoading}
      >
        Sign Out
      </Button>

      <Spacer size="lg" />

      {/* Version */}
      <Text variant="caption" color="textMuted" center>
        Stream Pilot v1.0.0
      </Text>

      {/* Profile Modal */}
      <Modal
        visible={profileModalVisible}
        onClose={() => setProfileModalVisible(false)}
        title="Edit Profile"
      >
        <Input
          label="Display Name"
          placeholder="Your name"
          value={displayName}
          onChangeText={setDisplayName}
        />
        <Spacer size="lg" />
        <Button
          variant="primary"
          fullWidth
          onPress={saveProfile}
          loading={saving}
        >
          Save
        </Button>
      </Modal>

      {/* AI Settings Modal */}
      <Modal
        visible={aiModalVisible}
        onClose={() => setAiModalVisible(false)}
        title="AI Settings"
      >
        <Text variant="label" color="textSecondary">Response Tone</Text>
        <Spacer size="sm" />
        <View style={styles.toneOptions}>
          {['friendly', 'professional', 'casual', 'enthusiastic'].map((t) => (
            <Button
              key={t}
              variant={tone === t ? 'primary' : 'secondary'}
              size="sm"
              onPress={() => setTone(t)}
              style={styles.toneButton}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Button>
          ))}
        </View>
        <Spacer size="xl" />
        <Switch
          label="Auto-respond"
          description="Automatically send AI responses to questions"
          value={autoRespond}
          onValueChange={setAutoRespond}
        />
        <Spacer size="lg" />
        <Button
          variant="primary"
          fullWidth
          onPress={saveAiSettings}
          loading={saving}
        >
          Save Settings
        </Button>
      </Modal>
    </Container>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  sectionTitle: {
    // No additional styles
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
    marginLeft: spacing.md,
    gap: spacing.xxs,
  },
  subscriptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  planInfo: {
    flex: 1,
  },
  toneOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  toneButton: {
    minWidth: '45%',
  },
});

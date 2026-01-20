/**
 * FAQs Screen
 * 
 * FAQ template management for AI responses.
 */

import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  Container,
  Text,
  Button,
  Card,
  Spacer,
  LoadingSpinner,
  EmptyState,
  Modal,
  Input,
} from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import { colors, spacing, radius } from '@/constants';
import { FAQ } from '@/types';

export default function FAQsScreen() {
  const { user } = useAuth();

  // State
  const [loading, setLoading] = useState(true);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  
  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FAQ | null>(null);
  const [saving, setSaving] = useState(false);

  // Form state
  const [questionPattern, setQuestionPattern] = useState('');
  const [answerTemplate, setAnswerTemplate] = useState('');

  // Fetch FAQs
  const fetchFaqs = useCallback(async () => {
    if (!user) return;

    try {
      console.log('[FAQs] fetching...');
      const { data, error } = await supabase
        .from('faqs')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      console.log('[FAQs] fetched', data?.length || 0, 'FAQs');
      setFaqs(data || []);
    } catch (error: any) {
      console.error('[FAQs] fetch error:', error.message);
      Alert.alert('Error', 'Failed to load FAQs');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user]);

  useEffect(() => {
    fetchFaqs();
  }, [fetchFaqs]);

  // Reset form
  const resetForm = () => {
    setQuestionPattern('');
    setAnswerTemplate('');
    setEditingFaq(null);
  };

  // Open modal for new FAQ
  const handleAddFaq = () => {
    resetForm();
    setModalVisible(true);
  };

  // Open modal for editing
  const handleEditFaq = (faq: FAQ) => {
    setEditingFaq(faq);
    setQuestionPattern(faq.question_pattern);
    setAnswerTemplate(faq.answer_template);
    setModalVisible(true);
  };

  // Save FAQ
  const handleSave = async () => {
    if (!questionPattern.trim() || !answerTemplate.trim()) {
      Alert.alert('Error', 'Both question and answer are required');
      return;
    }

    setSaving(true);

    try {
      const faqData = {
        user_id: user!.id,
        question_pattern: questionPattern.trim(),
        answer_template: answerTemplate.trim(),
        updated_at: new Date().toISOString(),
      };

      if (editingFaq) {
        // Update
        console.log('[FAQs] updating FAQ:', editingFaq.id);
        const { error } = await supabase
          .from('faqs')
          .update(faqData)
          .eq('id', editingFaq.id)
          .eq('user_id', user!.id);

        if (error) throw error;
        console.log('[FAQs] FAQ updated');
      } else {
        // Create
        console.log('[FAQs] creating FAQ');
        const { error } = await supabase
          .from('faqs')
          .insert(faqData);

        if (error) throw error;
        console.log('[FAQs] FAQ created');
      }

      setModalVisible(false);
      resetForm();
      fetchFaqs();
    } catch (error: any) {
      console.error('[FAQs] save error:', error.message);
      Alert.alert('Error', 'Failed to save FAQ');
    } finally {
      setSaving(false);
    }
  };

  // Delete FAQ
  const handleDelete = (faq: FAQ) => {
    Alert.alert(
      'Delete FAQ',
      'Are you sure you want to delete this FAQ?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('[FAQs] deleting FAQ:', faq.id);
              const { error } = await supabase
                .from('faqs')
                .delete()
                .eq('id', faq.id)
                .eq('user_id', user!.id);

              if (error) throw error;
              console.log('[FAQs] FAQ deleted');
              fetchFaqs();
            } catch (error: any) {
              console.error('[FAQs] delete error:', error.message);
              Alert.alert('Error', 'Failed to delete FAQ');
            }
          },
        },
      ]
    );
  };

  // Render FAQ item
  const renderFaq = ({ item }: { item: FAQ }) => (
    <Card
      style={styles.faqCard}
      onPress={() => handleEditFaq(item)}
    >
      <View style={styles.faqHeader}>
        <View style={styles.faqIcon}>
          <Ionicons name="help-circle-outline" size={24} color={colors.secondary} />
        </View>
        <Text variant="caption" color="textMuted">Question Pattern</Text>
      </View>
      <Spacer size="xs" />
      <Text variant="bodyMedium" numberOfLines={2}>{item.question_pattern}</Text>
      
      <Spacer size="md" />
      
      <View style={styles.faqHeader}>
        <View style={[styles.faqIcon, { backgroundColor: colors.success + '20' }]}>
          <Ionicons name="chatbubble-outline" size={20} color={colors.success} />
        </View>
        <Text variant="caption" color="textMuted">Answer Template</Text>
      </View>
      <Spacer size="xs" />
      <Text variant="bodySmall" color="textSecondary" numberOfLines={3}>
        {item.answer_template}
      </Text>

      <Spacer size="sm" />
      <View style={styles.faqActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleEditFaq(item)}
        >
          <Ionicons name="pencil-outline" size={18} color={colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleDelete(item)}
        >
          <Ionicons name="trash-outline" size={18} color={colors.error} />
        </TouchableOpacity>
      </View>
    </Card>
  );

  // Loading state
  if (loading) {
    return (
      <Container>
        <LoadingSpinner message="Loading FAQs..." />
      </Container>
    );
  }

  return (
    <Container noPaddingHorizontal>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h1">FAQs</Text>
        <Button
          variant="primary"
          icon="add-outline"
          size="sm"
          onPress={handleAddFaq}
        >
          Add
        </Button>
      </View>

      {/* FAQs List */}
      {faqs.length === 0 ? (
        <EmptyState
          icon="chatbubbles-outline"
          title="No FAQs yet"
          description="Add common questions and answers to help the AI respond faster"
          actionLabel="Add FAQ"
          onAction={handleAddFaq}
        />
      ) : (
        <FlatList
          data={faqs}
          keyExtractor={(item) => item.id}
          renderItem={renderFaq}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            fetchFaqs();
          }}
        />
      )}

      {/* Add/Edit Modal */}
      <Modal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          resetForm();
        }}
        title={editingFaq ? 'Edit FAQ' : 'Add FAQ'}
      >
        <Input
          label="Question Pattern *"
          placeholder="e.g., What sizes do you have?"
          value={questionPattern}
          onChangeText={setQuestionPattern}
          multiline
          numberOfLines={2}
          helper="Common question viewers might ask"
        />
        <Input
          label="Answer Template *"
          placeholder="e.g., We have sizes S, M, L, and XL available! Let me know what size you need."
          value={answerTemplate}
          onChangeText={setAnswerTemplate}
          multiline
          numberOfLines={4}
          helper="How you'd like to respond"
        />
        <Spacer size="lg" />
        <Button
          variant="primary"
          fullWidth
          onPress={handleSave}
          loading={saving}
        >
          {editingFaq ? 'Update FAQ' : 'Add FAQ'}
        </Button>
      </Modal>
    </Container>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  list: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  faqCard: {
    marginBottom: spacing.md,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  faqIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.secondary + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  faqActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.md,
  },
  actionButton: {
    padding: spacing.xs,
  },
});

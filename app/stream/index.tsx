/**
 * Stream Screen
 * 
 * Live stream mode with mock chat and AI response suggestions.
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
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
import { ChatMessage, AiResponse, Product, FAQ } from '@/types';

// =============================================================================
// MOCK DATA
// =============================================================================

const MOCK_USERNAMES = [
  'sarah_shops', 'mike_collector', 'vintage_lover', 'deal_hunter',
  'fashion_fan', 'curious_buyer', 'quick_buyer', 'style_seeker',
];

const MOCK_QUESTIONS = [
  'What size is this?',
  'Do you ship to Canada?',
  'Is this still available?',
  'What material is this?',
  'Can I get a discount for multiple items?',
  'How long is shipping?',
  'Do you have this in other colors?',
  'Is this authentic?',
  'Can you hold this for me?',
  'What\'s the condition?',
];

const MOCK_COMMENTS = [
  'Love this! 😍',
  'Fire! 🔥',
  'Need this',
  'So cute!',
  'Following!',
  'Great selection',
  '👏👏👏',
  'Amazing!',
];

// =============================================================================
// COMPONENT
// =============================================================================

export default function StreamScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const flatListRef = useRef<FlatList>(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // State
  const [isLive, setIsLive] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [aiResponses, setAiResponses] = useState<AiResponse[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [generatingResponse, setGeneratingResponse] = useState(false);

  // Live pulse animation
  useEffect(() => {
    if (isLive) {
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    }
  }, [isLive]);

  // Fetch user data
  useEffect(() => {
    fetchUserData();
  }, [user]);

  // Mock chat messages when live
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      addMockMessage();
    }, 2000 + Math.random() * 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  const fetchUserData = async () => {
    if (!user) return;

    try {
      console.log('[Stream] fetching user data...');
      
      const [productsRes, faqsRes] = await Promise.all([
        supabase.from('products').select('*').eq('user_id', user.id),
        supabase.from('faqs').select('*').eq('user_id', user.id),
      ]);

      setProducts(productsRes.data || []);
      setFaqs(faqsRes.data || []);
      
      console.log('[Stream] user data fetched');
    } catch (error) {
      console.error('[Stream] fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Add mock chat message
  const addMockMessage = () => {
    const isQuestion = Math.random() > 0.4; // 60% questions
    const username = MOCK_USERNAMES[Math.floor(Math.random() * MOCK_USERNAMES.length)];
    const message = isQuestion
      ? MOCK_QUESTIONS[Math.floor(Math.random() * MOCK_QUESTIONS.length)]
      : MOCK_COMMENTS[Math.floor(Math.random() * MOCK_COMMENTS.length)];

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      username,
      message,
      timestamp: new Date(),
      isQuestion,
    };

    setMessages((prev) => [...prev.slice(-50), newMessage]); // Keep last 50

    // Auto-scroll
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);

    // If question, generate AI response
    if (isQuestion) {
      generateAiResponse(newMessage);
    }
  };

  // Generate AI response (mock for now)
  const generateAiResponse = async (question: ChatMessage) => {
    setGeneratingResponse(true);

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Find matching FAQ
    const matchingFaq = faqs.find((faq) =>
      question.message.toLowerCase().includes(faq.question_pattern.toLowerCase().split(' ')[0])
    );

    // Generate response based on FAQs or products
    let suggestedResponse = '';
    let relatedProduct = null;

    if (matchingFaq) {
      suggestedResponse = matchingFaq.answer_template;
    } else if (question.message.toLowerCase().includes('size')) {
      const productWithSize = products.find((p) => p.size_info);
      if (productWithSize) {
        suggestedResponse = `We have ${productWithSize.size_info}! Let me know what size you need 👍`;
        relatedProduct = productWithSize.name;
      } else {
        suggestedResponse = 'Let me check the sizes for you! One moment...';
      }
    } else if (question.message.toLowerCase().includes('ship')) {
      const productWithShipping = products.find((p) => p.shipping_info);
      if (productWithShipping) {
        suggestedResponse = productWithShipping.shipping_info || 'Yes, we ship! DM me for details 📦';
      } else {
        suggestedResponse = 'Yes, we ship! Send me a DM for shipping details 📦';
      }
    } else if (question.message.toLowerCase().includes('available')) {
      suggestedResponse = 'Yes, it\'s still available! Let me know if you want it 🙌';
    } else if (question.message.toLowerCase().includes('price') || question.message.toLowerCase().includes('discount')) {
      suggestedResponse = 'DM me for pricing details! I can work with you 💰';
    } else {
      suggestedResponse = 'Great question! Let me get back to you on that 😊';
    }

    const aiResponse: AiResponse = {
      id: Date.now().toString(),
      question: question.message,
      suggestedResponse,
      confidence: Math.random() * 0.3 + 0.7, // 70-100%
      relatedProduct,
      timestamp: new Date(),
    };

    setAiResponses((prev) => [aiResponse, ...prev.slice(0, 4)]); // Keep last 5
    setGeneratingResponse(false);
  };

  // Copy response to clipboard (mock - just show alert)
  const handleCopyResponse = (response: string) => {
    Alert.alert('Copied!', 'Response copied to clipboard. Paste it in your stream chat.');
  };

  // Start/Stop stream
  const toggleStream = () => {
    if (isLive) {
      Alert.alert(
        'End Stream',
        'Are you sure you want to end the stream?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'End',
            style: 'destructive',
            onPress: () => {
              setIsLive(false);
              setMessages([]);
              setAiResponses([]);
            },
          },
        ]
      );
    } else {
      setIsLive(true);
    }
  };

  // Render chat message
  const renderMessage = ({ item }: { item: ChatMessage }) => (
    <View style={[styles.messageRow, item.isQuestion && styles.questionRow]}>
      <Text variant="bodySmall" style={styles.username}>
        {item.username}:
      </Text>
      <Text variant="bodySmall" color={item.isQuestion ? 'text' : 'textMuted'}>
        {item.message}
      </Text>
      {item.isQuestion && (
        <View style={styles.questionBadge}>
          <Ionicons name="help-circle" size={14} color={colors.warning} />
        </View>
      )}
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <LoadingSpinner message="Preparing stream..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="close" size={28} color={colors.text} />
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          {isLive && (
            <View style={styles.liveIndicator}>
              <Animated.View
                style={[
                  styles.liveDot,
                  { transform: [{ scale: pulseAnim }] },
                ]}
              />
              <Text variant="buttonSmall" color="error">LIVE</Text>
            </View>
          )}
          <Text variant="bodySmall" color="textMuted">
            {isLive ? `${messages.length} messages` : 'Stream Pilot'}
          </Text>
        </View>

        <TouchableOpacity onPress={toggleStream}>
          <Badge variant={isLive ? 'error' : 'success'}>
            {isLive ? 'End' : 'Start'}
          </Badge>
        </TouchableOpacity>
      </View>

      {/* Not Live State */}
      {!isLive && (
        <View style={styles.notLiveContainer}>
          <View style={styles.notLiveIcon}>
            <Ionicons name="radio-outline" size={64} color={colors.primary} />
          </View>
          <Spacer size="lg" />
          <Text variant="h2" center>Ready to Go Live</Text>
          <Spacer size="sm" />
          <Text variant="body" color="textMuted" center>
            Start your stream and the AI will help{'\n'}answer viewer questions in real-time
          </Text>
          <Spacer size="xxl" />
          
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text variant="h3" color="primary">{products.length}</Text>
              <Text variant="caption" color="textMuted">Products</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text variant="h3" color="primary">{faqs.length}</Text>
              <Text variant="caption" color="textMuted">FAQs</Text>
            </View>
          </View>

          <Spacer size="xxl" />
          
          <Button
            variant="primary"
            icon="radio"
            onPress={toggleStream}
            style={styles.startButton}
          >
            Start Demo Stream
          </Button>
          
          <Spacer size="md" />
          
          <Text variant="caption" color="textMuted" center>
            This is a demo mode with simulated chat.{'\n'}
            Real TikTok integration coming soon!
          </Text>
        </View>
      )}

      {/* Live Stream View */}
      {isLive && (
        <View style={styles.liveContainer}>
          {/* Chat Section */}
          <View style={styles.chatSection}>
            <View style={styles.chatHeader}>
              <Ionicons name="chatbubbles-outline" size={18} color={colors.textMuted} />
              <Text variant="bodySmall" color="textMuted"> Live Chat</Text>
            </View>
            <FlatList
              ref={flatListRef}
              data={messages}
              keyExtractor={(item) => item.id}
              renderItem={renderMessage}
              style={styles.chatList}
              showsVerticalScrollIndicator={false}
            />
          </View>

          {/* AI Responses Section */}
          <View style={styles.aiSection}>
            <View style={styles.aiHeader}>
              <Ionicons name="sparkles" size={18} color={colors.primary} />
              <Text variant="bodySmall" color="primary"> AI Suggestions</Text>
              {generatingResponse && (
                <LoadingSpinner size="small" color={colors.primary} />
              )}
            </View>

            {aiResponses.length === 0 ? (
              <View style={styles.aiEmpty}>
                <Text variant="bodySmall" color="textMuted" center>
                  AI will suggest responses when viewers ask questions
                </Text>
              </View>
            ) : (
              <FlatList
                data={aiResponses}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <Card style={styles.aiCard} onPress={() => handleCopyResponse(item.suggestedResponse)}>
                    <View style={styles.aiCardHeader}>
                      <Text variant="caption" color="textMuted" numberOfLines={1}>
                        Q: {item.question}
                      </Text>
                      <Badge variant="success" size="sm">
                        {Math.round(item.confidence * 100)}%
                      </Badge>
                    </View>
                    <Spacer size="xs" />
                    <Text variant="bodySmall">{item.suggestedResponse}</Text>
                    <Spacer size="sm" />
                    <View style={styles.aiCardFooter}>
                      {item.relatedProduct && (
                        <Text variant="caption" color="primary">
                          📦 {item.relatedProduct}
                        </Text>
                      )}
                      <TouchableOpacity
                        style={styles.copyButton}
                        onPress={() => handleCopyResponse(item.suggestedResponse)}
                      >
                        <Ionicons name="copy-outline" size={16} color={colors.primary} />
                        <Text variant="caption" color="primary"> Copy</Text>
                      </TouchableOpacity>
                    </View>
                  </Card>
                )}
                showsVerticalScrollIndicator={false}
              />
            )}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerCenter: {
    alignItems: 'center',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.error,
  },
  notLiveContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  notLiveIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primaryMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
    marginHorizontal: spacing.lg,
  },
  startButton: {
    minWidth: 200,
  },
  liveContainer: {
    flex: 1,
  },
  chatSection: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surface,
  },
  chatList: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    flexWrap: 'wrap',
  },
  questionRow: {
    backgroundColor: colors.warning + '10',
    marginHorizontal: -spacing.md,
    paddingHorizontal: spacing.md,
    borderLeftWidth: 2,
    borderLeftColor: colors.warning,
  },
  username: {
    color: colors.primary,
    marginRight: spacing.xs,
    fontWeight: '600',
  },
  questionBadge: {
    marginLeft: spacing.xs,
  },
  aiSection: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.xs,
  },
  aiEmpty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  aiCard: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  aiCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  aiCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.xs,
  },
});

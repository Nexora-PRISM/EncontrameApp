import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Animated, FlatList, StyleSheet, Text, View } from 'react-native';

import { AdNativeCard } from '@/components/ad-native-card';
import { BrandEnter, useSkipInitialEnter } from '@/components/brand-enter';
import { ChatTypingDots } from '@/components/chat-typing-dots';
import { Radius, type BrandColors } from '@/constants/brand';
import { PageGutter } from '@/constants/theme';
import type { ChatController } from '@/features/chat/chat.controller';
import { chatAdCountForReplies, isSensitiveChatTurn } from '@/lib/ad-rules';
import { useBrand } from '@/lib/brand-theme';
import { moderateText } from '@/lib/content-moderation';
import { env } from '@/lib/env';
import { useT } from '@/lib/i18n';
import { useScrollListToEnd } from '@/lib/use-scroll-list-to-end';
import type { ChatMessage } from '@/services/chat/chat.types';

type ChatRow =
  | { kind: 'message'; id: string; message: ChatMessage }
  | { kind: 'ad'; id: string };

function buildChatRows(
  messages: ChatMessage[],
  streaming: boolean,
): ChatRow[] {
  const rows: ChatRow[] = [];
  let assistantReplies = 0;
  let adsPlaced = 0;
  let lastUserText = '';
  const allowedAds =
    env.adsEnabled && !streaming ? chatAdCountForReplies(
      messages.filter((message) => message.role === 'assistant' && message.text.length > 0).length,
    ) : 0;

  for (const message of messages) {
    rows.push({ kind: 'message', id: message.id, message });
    if (message.role === 'user') {
      lastUserText = message.text;
      continue;
    }
    if (message.text.length === 0) continue;
    assistantReplies += 1;
    const shouldPlace =
      adsPlaced < allowedAds &&
      assistantReplies >= 3 &&
      (assistantReplies === 3 || (assistantReplies - 3) % 4 === 0) &&
      !isSensitiveChatTurn(lastUserText, message.text) &&
      moderateText(lastUserText, 'report').action !== 'support' &&
      moderateText(message.text, 'report').action !== 'support';
    if (shouldPlace) {
      adsPlaced += 1;
      rows.push({ kind: 'ad', id: `chat-ad-${adsPlaced}` });
    }
  }

  return rows;
}

interface ChatMessagesSectionProps {
  controller: ChatController;
}

export function ChatMessagesSection({ controller }: ChatMessagesSectionProps) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const lastMessageId = controller.messages.at(-1)?.id;
  const skipEnter = useSkipInitialEnter(controller.messages.map((message) => message.id));
  const visibleMessages = controller.messages.filter(
    (message) => message.role === 'user' || message.text.length > 0,
  );
  const rows = useMemo(
    () => buildChatRows(visibleMessages, controller.streamAnimationActive || controller.sending),
    [controller.sending, controller.streamAnimationActive, visibleMessages],
  );
  const { listRef, scrollToEnd, onListLayout, onListScroll } = useScrollListToEnd<ChatRow>(
    `${lastMessageId ?? ''}:${controller.sending ? '1' : '0'}`,
  );

  const renderItem = ({ item }: { item: ChatRow }) => {
    if (item.kind === 'ad') {
      return (
        <View style={styles.adRow}>
          <AdNativeCard variant="chat" wide />
        </View>
      );
    }
    const message = item.message;
    const isUser = message.role === 'user';
    const isStreaming =
      controller.streamAnimationActive && message.id === controller.streamingAssistantId;
    return (
      <BrandEnter
        from="up"
        skip={skipEnter(message.id)}
        style={[styles.row, isUser ? styles.rowUser : styles.rowAI]}
      >
        <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleAI]}>
          <Text style={[styles.text, isUser ? styles.textUser : styles.textAI]}>
            {message.text}
            {isStreaming && message.text.length > 0 ? <FadingEllipsis /> : null}
          </Text>
        </View>
        <Text style={styles.time}>{message.time}</Text>
      </BrandEnter>
    );
  };

  if (controller.loading && controller.messages.length === 0) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={brand.blue} />
        <Text style={styles.loadingText}>{t('Um momento…')}</Text>
      </View>
    );
  }

  return (
    <FlatList
      ref={listRef}
      data={rows}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      style={styles.list}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive"
      onLayout={onListLayout}
      onScroll={onListScroll}
      scrollEventThrottle={16}
      showsVerticalScrollIndicator={false}
      onContentSizeChange={() => scrollToEnd()}
      ListHeaderComponent={<Text style={styles.dateLabel}>{controller.today}</Text>}
      ListFooterComponent={
        controller.sending && !controller.streamStarted ? (
          <BrandEnter from="up" style={[styles.row, styles.rowAI, styles.typingFooter]}>
            <View style={[styles.bubble, styles.bubbleAI, styles.typingBubble]} onLayout={() => scrollToEnd()}>
              <ChatTypingDots />
            </View>
          </BrandEnter>
        ) : (
          <View style={styles.footerSpacer} />
        )
      }
    />
  );
}

function FadingEllipsis() {
  const [opacity] = useState(() => new Animated.Value(0.25));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.25, duration: 350, useNativeDriver: true }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return <Animated.Text style={{ opacity }}> …</Animated.Text>;
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    content: {
      paddingHorizontal: PageGutter,
      paddingTop: 16,
      paddingBottom: 20,
      flexGrow: 1,
    },
    list: {
      flex: 1,
      minHeight: 0,
    },
    loading: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    loadingText: {
      fontSize: 13,
      color: brand.textMuted,
    },
    dateLabel: {
      alignSelf: 'center',
      fontSize: 13,
      fontWeight: '600',
      color: brand.textMuted,
      marginBottom: 18,
    },
    row: {
      maxWidth: '82%',
      gap: 4,
      marginBottom: 18,
    },
    rowUser: {
      alignSelf: 'flex-end',
      alignItems: 'flex-end',
    },
    rowAI: {
      alignSelf: 'flex-start',
      alignItems: 'flex-start',
    },
    bubble: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: Radius.lg,
    },
    bubbleUser: {
      backgroundColor: brand.chatBubbleUser,
      borderBottomRightRadius: Radius.sm,
    },
    bubbleAI: {
      backgroundColor: brand.chatBubbleAI,
      borderBottomLeftRadius: Radius.sm,
    },
    typingBubble: {
      paddingHorizontal: 14,
      paddingVertical: 14,
    },
    typingFooter: {
      paddingBottom: 8,
    },
    footerSpacer: {
      height: 4,
    },
    text: {
      fontSize: 15,
      lineHeight: 21,
    },
    textUser: {
      color: brand.onChatBubbleUser,
      fontWeight: '600',
    },
    textAI: {
      color: brand.textDark,
    },
    time: {
      fontSize: 12,
      color: brand.placeholder,
    },
    adRow: {
      width: '100%',
      marginBottom: 18,
    },
  });
}

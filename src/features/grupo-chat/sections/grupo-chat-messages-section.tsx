import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandEnter, useSkipInitialEnter } from '@/components/brand-enter';
import { Radius, type BrandColors } from '@/constants/brand';
import { PageGutter } from '@/constants/theme';
import type { GrupoChatController } from '@/features/grupo-chat/grupo-chat.controller';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import { useScrollListToEnd } from '@/lib/use-scroll-list-to-end';
import type { GroupChatMessage } from '@/services/grupo-chat/grupo-chat.types';

interface GrupoChatMessagesSectionProps {
  controller: GrupoChatController;
}

export function GrupoChatMessagesSection({ controller }: GrupoChatMessagesSectionProps) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const lastMessageId = controller.messages.at(-1)?.id;
  const skipEnter = useSkipInitialEnter(controller.messages.map((message) => message.id));
  const { listRef, scrollToEnd, onListLayout, onListScroll } = useScrollListToEnd<GroupChatMessage>(
    lastMessageId ?? '',
  );

  const renderItem = ({ item }: { item: GroupChatMessage }) => {
    if (item.isMine) {
      return (
        <BrandEnter from="up" skip={skipEnter(item.id)} style={[styles.row, styles.rowMine]}>
          <View style={[styles.bubble, styles.bubbleMine]}>
            <Text style={[styles.text, styles.textMine]}>{item.text}</Text>
          </View>
          <Text style={styles.time}>{item.time}</Text>
        </BrandEnter>
      );
    }

    return (
      <BrandEnter from="up" skip={skipEnter(item.id)} style={[styles.row, styles.rowOther]}>
        <View style={styles.senderRow}>
          <View style={styles.avatar}>
            <MaterialCommunityIcons name="account" size={20} color={brand.avatarIcon} />
          </View>
          <Text style={styles.senderName}>{item.sender.name || t('Usuário')}</Text>
        </View>
        <View style={[styles.bubble, styles.bubbleOther]}>
          <Text style={[styles.text, styles.textOther]}>{item.text}</Text>
        </View>
        <Text style={styles.time}>{item.time}</Text>
        <View style={styles.actions}>
          <Pressable
            onPress={() => controller.reportMessage(item)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={t('Denunciar esta mensagem')}
          >
            <Text style={styles.action}>{t('Denunciar')}</Text>
          </Pressable>
          <Pressable
            onPress={() => controller.blockSender(item)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={t('Bloquear esta pessoa')}
          >
            <Text style={styles.action}>{t('Bloquear')}</Text>
          </Pressable>
        </View>
      </BrandEnter>
    );
  };

  return (
    <FlatList
      ref={listRef}
      data={controller.messages}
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
      ListEmptyComponent={
        controller.historyFailed ? (
          <View style={styles.failed}>
            <Text style={styles.failedText}>{t('Não foi possível carregar as mensagens.')}</Text>
            <Pressable onPress={controller.retryHistory} accessibilityRole="button" hitSlop={8}>
              <Text style={styles.failedAction}>{t('Tentar de novo')}</Text>
            </Pressable>
          </View>
        ) : null
      }
    />
  );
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
    failed: {
      alignItems: 'center',
      gap: 10,
      paddingVertical: 24,
    },
    failedText: {
      fontSize: 15,
      color: brand.textMuted,
      textAlign: 'center',
    },
    failedAction: {
      fontSize: 15,
      fontWeight: '700',
      color: brand.blue,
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
    rowMine: {
      alignSelf: 'flex-end',
      alignItems: 'flex-end',
    },
    rowOther: {
      alignSelf: 'flex-start',
      alignItems: 'flex-start',
    },
    senderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 2,
    },
    avatar: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: brand.avatarBackground,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    senderName: {
      fontSize: 13,
      fontWeight: '700',
      color: brand.textMuted,
    },
    bubble: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: Radius.lg,
    },
    bubbleMine: {
      backgroundColor: brand.chatBubbleUser,
      borderBottomRightRadius: Radius.sm,
    },
    bubbleOther: {
      backgroundColor: brand.chatBubbleAI,
      borderBottomLeftRadius: Radius.sm,
    },
    text: {
      fontSize: 15,
      lineHeight: 21,
    },
    textMine: {
      color: brand.onChatBubbleUser,
      fontWeight: '600',
    },
    textOther: {
      color: brand.textDark,
    },
    time: {
      fontSize: 12,
      color: brand.placeholder,
    },
    actions: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 2,
    },
    action: {
      fontSize: 12,
      fontWeight: '700',
      color: brand.textMuted,
    },
  });
}

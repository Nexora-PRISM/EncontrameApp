import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { type BrandColors, Radius } from '@/constants/brand';
import { DemoNotice } from '@/features/next/sections/next-ui';
import type { AssistenteController, ChatMessage } from '@/features/next/assistente.controller';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

/** Conversa: aviso de demonstração e mensagens. */
export function AssistenteMessages({ controller: c }: { controller: AssistenteController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <View style={styles.messages}>
      <DemoNotice text={t('Demonstração: respostas prontas, sem inteligência artificial. Entende perguntas em português e nada da conversa é guardado.')} />
      {c.messages.map((message) => (
        <Bubble key={message.id} message={message} onOpen={c.open} styles={styles} brand={brand} />
      ))}
      {c.thinking ? <ActivityIndicator color={brand.orange} style={styles.thinking} /> : null}
    </View>
  );
}

function Bubble({
  message,
  onOpen,
  styles,
  brand,
}: {
  message: ChatMessage;
  onOpen: (route: string) => void;
  styles: ReturnType<typeof makeStyles>;
  brand: BrandColors;
}) {
  const t = useT();
  const mine = message.from === 'voce';
  const reply = message.reply;
  const text = message.translate ? t(message.text) : message.text;
  if (mine) {
    return (
      <View style={[styles.bubble, styles.mine]}>
        <Text style={styles.mineText}>{text}</Text>
      </View>
    );
  }
  return (
    <View style={[styles.bubble, styles.theirs, reply?.refused && styles.refused]}>
      {reply?.refused ? (
        <View style={styles.refusedHead}>
          <MaterialCommunityIcons name="shield-lock-outline" size={16} color={brand.orangeText} />
          <Text style={styles.refusedLabel}>{t('Isso eu não faço')}</Text>
        </View>
      ) : null}
      <Text style={styles.theirsText}>{text}</Text>
      {reply && reply.details.length > 0 ? (
        <View style={styles.details}>
          {reply.details.map((detail) => (
            <Text key={detail} style={styles.theirsText}>
              • {t(detail)}
            </Text>
          ))}
        </View>
      ) : null}
      {reply?.route && reply.routeLabel ? (
        <BrandButton
          label={t(reply.routeLabel)}
          variant={reply.route === '/pedir-ajuda' ? 'orange' : 'outline'}
          trailingIcon="arrow-right"
          onPress={() => onOpen(reply.route as string)}
          containerStyle={styles.routeButton}
        />
      ) : null}
    </View>
  );
}

/** Perguntas prontas e campo de mensagem (fixos embaixo). */
export function AssistenteComposer({ controller: c }: { controller: AssistenteController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const canSend = c.input.trim().length > 0 && !c.thinking;
  return (
    <View style={styles.composer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.suggestions} keyboardShouldPersistTaps="handled">
        {c.suggestions.map((suggestion) => (
          <Pressable
            key={suggestion}
            onPress={() => c.suggest(suggestion)}
            disabled={c.thinking}
            accessibilityRole="button"
            style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
          >
            <Text style={styles.chipText}>{t(suggestion)}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.inputRow}>
        <TextInput
          value={c.input}
          onChangeText={c.setInput}
          placeholder={t('Escreva sua pergunta')}
          placeholderTextColor={brand.placeholder}
          style={styles.input}
          maxLength={500}
          returnKeyType="send"
          onSubmitEditing={c.send}
          accessibilityLabel={t('Sua pergunta')}
        />
        <Pressable
          onPress={c.send}
          disabled={!canSend}
          accessibilityRole="button"
          accessibilityLabel={t('Enviar')}
          style={({ pressed }) => [styles.send, !canSend && styles.sendOff, pressed && styles.pressed]}
        >
          <MaterialCommunityIcons name="send" size={20} color={brand.onPrimary} />
        </Pressable>
      </View>
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    messages: { gap: 10 },
    thinking: { alignSelf: 'flex-start', marginLeft: 12 },
    bubble: { maxWidth: '88%', borderRadius: Radius.lg, paddingHorizontal: 14, paddingVertical: 10, gap: 8 },
    mine: { alignSelf: 'flex-end', backgroundColor: brand.chatBubbleUser, borderBottomRightRadius: 6 },
    mineText: { fontSize: 15, lineHeight: 21, color: brand.onChatBubbleUser },
    theirs: {
      alignSelf: 'flex-start',
      backgroundColor: brand.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
      borderBottomLeftRadius: 6,
    },
    theirsText: { fontSize: 15, lineHeight: 21, color: brand.textDark },
    refused: { borderColor: brand.attentionBorder, backgroundColor: brand.attentionSoft },
    refusedHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    refusedLabel: { fontSize: 12, fontWeight: '800', letterSpacing: 0.6, color: brand.orangeText, textTransform: 'uppercase' },
    details: { gap: 2 },
    routeButton: { alignSelf: 'flex-start' },
    composer: {
      gap: 8,
      paddingTop: 8,
      paddingBottom: 12,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: brand.divider,
      backgroundColor: brand.white,
    },
    suggestions: { gap: 8, paddingHorizontal: 16 },
    chip: {
      borderRadius: Radius.pill,
      borderWidth: 1,
      borderColor: brand.fieldBorder,
      backgroundColor: brand.surface,
      paddingHorizontal: 12,
      paddingVertical: 7,
    },
    chipText: { fontSize: 13, fontWeight: '600', color: brand.textDark },
    pressed: { opacity: 0.8 },
    inputRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16 },
    input: {
      flex: 1,
      minHeight: 46,
      borderRadius: Radius.pill,
      borderWidth: 1,
      borderColor: brand.fieldBorder,
      backgroundColor: brand.fieldBackground,
      paddingHorizontal: 16,
      fontSize: 15,
      color: brand.textDark,
    },
    send: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', backgroundColor: brand.orange },
    sendOff: { opacity: 0.45 },
  });
}

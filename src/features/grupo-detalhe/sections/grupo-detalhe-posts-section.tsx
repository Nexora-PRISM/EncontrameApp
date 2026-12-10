import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { Radius, type BrandColors } from '@/constants/brand';
import { Elevation } from '@/constants/theme';
import type { GrupoDetalheController, GroupThread } from '@/features/grupo-detalhe/grupo-detalhe.controller';
import { formatGroupDate } from '@/features/grupos/group-labels';
import { useBrand } from '@/lib/brand-theme';
import { GROUP_MESSAGE_MAX } from '@/lib/group-rules';
import { useT } from '@/lib/i18n';
import { initialsOf } from '@/lib/initials';
import type { GroupPost } from '@/services/grupos/grupos.types';

export function GrupoDetalhePostsSection({ controller: c }: { controller: GrupoDetalheController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);

  if (!c.group || !c.readable) {
    return c.group ? (
      <View style={styles.locked}>
        <MaterialCommunityIcons name="lock-outline" size={28} color={brand.textMuted} />
        <Text style={styles.lockedText}>
          {t('As mensagens ficam visíveis só para quem participa do grupo.')}
        </Text>
      </View>
    ) : null;
  }

  return (
    <View style={styles.root}>
      {c.group.closed ? null : <Composer controller={c} />}

      {c.postsLoading ? (
        <ActivityIndicator style={styles.loading} color={brand.blue} />
      ) : c.postsFailed ? (
        <View style={styles.locked}>
          <Text style={styles.lockedText}>{t('Não foi possível carregar as mensagens.')}</Text>
          <BrandButton label={t('Tentar de novo')} variant="outline" onPress={c.refreshPosts} />
        </View>
      ) : c.threads.length === 0 ? (
        <View style={styles.locked}>
          <MaterialCommunityIcons name="message-text-outline" size={28} color={brand.textMuted} />
          <Text style={styles.lockedText}>{t('Ainda não há publicações. Comece a conversa.')}</Text>
        </View>
      ) : (
        c.threads.map((thread) => <Thread key={thread.post.id} thread={thread} controller={c} />)
      )}
    </View>
  );
}

function Composer({ controller: c }: { controller: GrupoDetalheController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const [draft, setDraft] = useState('');
  const canSend = draft.trim().length > 0 && !c.sending;

  const submit = () => {
    const text = draft;
    if (!text.trim()) return;
    setDraft('');
    return c.send(text).catch(() => setDraft(text));
  };

  return (
    <View style={styles.composer}>
      {c.replyTo ? (
        <View style={styles.replying}>
          <MaterialCommunityIcons name="reply-outline" size={16} color={brand.blue} />
          <Text style={styles.replyingText} numberOfLines={1}>
            {t('Comentando a publicação de {name}', { name: c.replyTo.authorName || t('Usuário') })}
          </Text>
          <Pressable onPress={c.cancelReply} hitSlop={8} accessibilityRole="button" accessibilityLabel={t('Cancelar')}>
            <MaterialCommunityIcons name="close" size={18} color={brand.textMuted} />
          </Pressable>
        </View>
      ) : null}
      <TextInput
        value={draft}
        onChangeText={setDraft}
        placeholder={c.replyTo ? t('Escreva um comentário') : t('Escreva para o grupo')}
        placeholderTextColor={brand.placeholder}
        multiline
        maxLength={GROUP_MESSAGE_MAX}
        style={styles.composerInput}
        accessibilityLabel={c.replyTo ? t('Escreva um comentário') : t('Escreva para o grupo')}
      />
      <View style={styles.composerFooter}>
        <Text style={styles.composerHint}>
          {t('Seja gentil. Não publique telefone, endereço nem documentos.')}
        </Text>
        <BrandButton
          label={c.replyTo ? t('Comentar') : t('Publicar')}
          variant="blue"
          onPress={submit}
          disabled={!canSend}
          loading={c.sending}
          style={styles.composerButton}
        />
      </View>
    </View>
  );
}

function Thread({ thread, controller: c }: { thread: GroupThread; controller: GrupoDetalheController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);

  return (
    <View style={styles.thread}>
      <Post post={thread.post} controller={c} />
      {thread.comments.length > 0 ? (
        <View style={styles.comments}>
          {thread.comments.map((comment) => (
            <Post key={comment.id} post={comment} controller={c} compact />
          ))}
        </View>
      ) : null}
      {c.group?.closed ? null : (
        <Pressable
          onPress={() => c.startReply(thread.post)}
          accessibilityRole="button"
          style={styles.replyButton}
          hitSlop={6}
        >
          <MaterialCommunityIcons name="comment-outline" size={16} color={brand.blue} />
          <Text style={styles.replyLabel}>
            {thread.comments.length > 0
              ? t('Comentar ({count})', { count: thread.comments.length })
              : t('Comentar')}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

function Post({
  post,
  controller: c,
  compact = false,
}: {
  post: GroupPost;
  controller: GrupoDetalheController;
  compact?: boolean;
}) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const name = post.isMine ? t('Você') : post.authorName || t('Usuário');

  return (
    <View style={[styles.post, compact && styles.postCompact]}>
      <View style={styles.postHead}>
        <View style={[styles.avatar, compact && styles.avatarCompact]}>
          <Text style={styles.avatarText}>{initialsOf(name)}</Text>
        </View>
        <View style={styles.postMeta}>
          <Text style={styles.author} numberOfLines={1}>
            {name}
          </Text>
          <Text style={styles.time}>{formatGroupDate(post.createdAt)}</Text>
        </View>
      </View>
      <Text style={[styles.text, compact && styles.textCompact]} selectable>
        {post.text}
      </Text>
      <View style={styles.postActions}>
        {post.isMine || c.isModerator ? (
          <Pressable onPress={() => void c.hidePost(post)} accessibilityRole="button" hitSlop={6}>
            <Text style={styles.postAction}>{post.isMine ? t('Apagar') : t('Ocultar')}</Text>
          </Pressable>
        ) : null}
        {post.isMine ? null : (
          <>
            <Pressable onPress={() => void c.reportPost(post)} accessibilityRole="button" hitSlop={6}>
              <Text style={styles.postAction}>{t('Denunciar')}</Text>
            </Pressable>
            <Pressable onPress={() => void c.blockAuthor(post)} accessibilityRole="button" hitSlop={6}>
              <Text style={styles.postAction}>{t('Bloquear')}</Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    root: {
      gap: 14,
    },
    loading: {
      marginTop: 24,
    },
    locked: {
      alignItems: 'center',
      gap: 10,
      paddingVertical: 28,
      paddingHorizontal: 16,
    },
    lockedText: {
      fontSize: 15,
      lineHeight: 21,
      color: brand.textMuted,
      textAlign: 'center',
    },
    composer: {
      gap: 10,
      padding: 14,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
      ...Elevation.card(brand),
    },
    replying: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    replyingText: {
      flex: 1,
      fontSize: 13,
      fontWeight: '600',
      color: brand.blue,
    },
    composerInput: {
      minHeight: 72,
      maxHeight: 180,
      padding: 12,
      borderRadius: Radius.md,
      backgroundColor: brand.fieldBackground,
      borderWidth: 1,
      borderColor: brand.fieldBorder,
      fontSize: 15,
      color: brand.textDark,
      textAlignVertical: 'top',
    },
    composerFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    composerHint: {
      flex: 1,
      fontSize: 12,
      lineHeight: 16,
      color: brand.textMuted,
    },
    composerButton: {
      minWidth: 120,
    },
    thread: {
      gap: 8,
      padding: 14,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
      ...Elevation.card(brand),
    },
    comments: {
      gap: 8,
      marginLeft: 14,
      paddingLeft: 12,
      borderLeftWidth: 2,
      borderLeftColor: brand.divider,
    },
    post: {
      gap: 8,
    },
    postCompact: {
      gap: 6,
    },
    postHead: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    avatar: {
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: brand.cream,
    },
    avatarCompact: {
      width: 28,
      height: 28,
      borderRadius: 14,
    },
    avatarText: {
      fontSize: 13,
      fontWeight: '700',
      color: brand.navy,
    },
    postMeta: {
      flex: 1,
      minWidth: 0,
    },
    author: {
      fontSize: 14,
      fontWeight: '700',
      color: brand.textDark,
    },
    time: {
      fontSize: 12,
      color: brand.textMuted,
    },
    text: {
      fontSize: 15,
      lineHeight: 22,
      color: brand.textDark,
    },
    textCompact: {
      fontSize: 14,
      lineHeight: 20,
    },
    postActions: {
      flexDirection: 'row',
      gap: 16,
    },
    postAction: {
      fontSize: 12,
      fontWeight: '600',
      color: brand.textMuted,
    },
    replyButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      alignSelf: 'flex-start',
      paddingVertical: 4,
    },
    replyLabel: {
      fontSize: 13,
      fontWeight: '700',
      color: brand.blue,
    },
  });
}

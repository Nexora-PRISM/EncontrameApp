import { useMemo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { Radius, type BrandColors } from '@/constants/brand';
import { Elevation } from '@/constants/theme';
import type { GrupoMembrosController } from '@/features/grupo-membros/grupo-membros.controller';
import {
  formatGroupDate,
  GROUP_ACTIVITY_FALLBACK,
  GROUP_ACTIVITY_LABELS,
  GROUP_ROLE_LABELS,
} from '@/features/grupos/group-labels';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import { initialsOf } from '@/lib/initials';
import type { GroupMember } from '@/services/grupos/grupos.types';

export function GrupoMembrosListSection({ controller: c }: { controller: GrupoMembrosController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);

  if (c.loading) return <ActivityIndicator style={styles.loading} color={brand.blue} />;
  if (!c.isMember) {
    return <Text style={styles.empty}>{t('Entre no grupo para ver quem participa.')}</Text>;
  }

  return (
    <View style={styles.root}>
      {c.isModerator ? (
        <View style={styles.block}>
          <Text style={styles.title} accessibilityRole="header">
            {t('Pedidos para entrar')}
          </Text>
          {c.pending.length === 0 ? (
            <Text style={styles.empty}>{t('Nenhum pedido no momento.')}</Text>
          ) : (
            <View style={styles.card}>
              {c.pending.map((member) => (
                <View key={member.userId} style={styles.row}>
                  <Avatar name={member.name} styles={styles} />
                  <Text style={styles.name} numberOfLines={1}>
                    {member.name || t('Usuário')}
                  </Text>
                  <Chip label={t('Aprovar')} onPress={() => void c.approve(member)} styles={styles} primary />
                  <Chip label={t('Recusar')} onPress={() => void c.reject(member)} styles={styles} />
                </View>
              ))}
            </View>
          )}
        </View>
      ) : null}

      <View style={styles.block}>
        <Text style={styles.title} accessibilityRole="header">
          {c.active.length === 1
            ? t('1 participante')
            : t('{count} participantes', { count: c.active.length })}
        </Text>
        <View style={styles.card}>
          {c.active.map((member) => (
            <MemberRow key={member.userId} member={member} controller={c} styles={styles} />
          ))}
        </View>
      </View>

      {c.isModerator ? (
        <View style={styles.block}>
          <Text style={styles.title} accessibilityRole="header">
            {t('Histórico do grupo')}
          </Text>
          <Text style={styles.hint}>{t('Só quem modera vê o histórico.')}</Text>
          {c.activityLoading ? (
            <ActivityIndicator color={brand.blue} />
          ) : c.activity.length === 0 ? (
            <Text style={styles.empty}>{t('Nada registrado ainda.')}</Text>
          ) : (
            <View style={styles.card}>
              {c.activity.map((item) => (
                <View key={item.id} style={styles.activityRow}>
                  <Text style={styles.activityText}>
                    {t(GROUP_ACTIVITY_LABELS[item.action] ?? GROUP_ACTIVITY_FALLBACK, {
                      name: item.actorName || t('Usuário'),
                    })}
                  </Text>
                  <Text style={styles.activityTime}>{formatGroupDate(item.createdAt)}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      ) : null}
    </View>
  );
}

type Styles = ReturnType<typeof makeStyles>;

function MemberRow({
  member,
  controller: c,
  styles,
}: {
  member: GroupMember;
  controller: GrupoMembrosController;
  styles: Styles;
}) {
  const t = useT();
  const roles = c.rolesFor(member);
  const removable = c.canRemove(member);

  return (
    <View style={styles.memberBlock}>
      <View style={styles.row}>
        <Avatar name={member.name} styles={styles} />
        <View style={styles.memberText}>
          <Text style={styles.name} numberOfLines={1}>
            {member.isMe ? t('Você') : member.name || t('Usuário')}
          </Text>
          <Text style={styles.role}>{t(GROUP_ROLE_LABELS[member.role])}</Text>
        </View>
      </View>
      {roles.length > 0 || removable ? (
        <View style={styles.memberActions}>
          {roles.map((role) => (
            <Chip
              key={role}
              label={t('Tornar {role}', { role: t(GROUP_ROLE_LABELS[role]).toLowerCase() })}
              onPress={() => void c.changeRole(member, role)}
              styles={styles}
            />
          ))}
          {removable ? <Chip label={t('Remover')} onPress={() => void c.remove(member)} styles={styles} /> : null}
        </View>
      ) : null}
    </View>
  );
}

function Avatar({ name, styles }: { name: string; styles: Styles }) {
  return (
    <View style={styles.avatar}>
      <Text style={styles.avatarText}>{initialsOf(name)}</Text>
    </View>
  );
}

function Chip({
  label,
  onPress,
  styles,
  primary = false,
}: {
  label: string;
  onPress: () => void;
  styles: Styles;
  primary?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.chip, primary && styles.chipPrimary, pressed && styles.chipPressed]}
    >
      <Text style={[styles.chipLabel, primary && styles.chipLabelPrimary]}>{label}</Text>
    </Pressable>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    root: {
      gap: 22,
    },
    loading: {
      marginTop: 32,
    },
    block: {
      gap: 8,
    },
    title: {
      fontSize: 13,
      fontWeight: '700',
      letterSpacing: 0.6,
      textTransform: 'uppercase',
      color: brand.textMuted,
    },
    hint: {
      fontSize: 13,
      color: brand.textMuted,
    },
    empty: {
      fontSize: 14,
      color: brand.textMuted,
    },
    card: {
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
      overflow: 'hidden',
      ...Elevation.card(brand),
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingHorizontal: 14,
      paddingVertical: 12,
    },
    memberBlock: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: brand.divider,
    },
    memberText: {
      flex: 1,
      minWidth: 0,
    },
    memberActions: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      paddingHorizontal: 14,
      paddingBottom: 12,
      paddingLeft: 60,
    },
    avatar: {
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: brand.cream,
    },
    avatarText: {
      fontSize: 13,
      fontWeight: '700',
      color: brand.navy,
    },
    name: {
      flex: 1,
      fontSize: 15,
      fontWeight: '600',
      color: brand.textDark,
    },
    role: {
      fontSize: 12,
      color: brand.textMuted,
    },
    chip: {
      minHeight: 34,
      paddingHorizontal: 12,
      borderRadius: Radius.pill,
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: brand.blue,
      backgroundColor: brand.surface,
    },
    chipPrimary: {
      backgroundColor: brand.blue,
    },
    chipPressed: {
      opacity: 0.75,
    },
    chipLabel: {
      fontSize: 13,
      fontWeight: '600',
      color: brand.blue,
    },
    chipLabelPrimary: {
      color: brand.onPrimary,
    },
    activityRow: {
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: brand.divider,
      gap: 2,
    },
    activityText: {
      fontSize: 14,
      color: brand.textDark,
    },
    activityTime: {
      fontSize: 12,
      color: brand.textMuted,
    },
  });
}

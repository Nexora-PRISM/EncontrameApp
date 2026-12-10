import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { Radius, type BrandColors } from '@/constants/brand';
import { Elevation } from '@/constants/theme';
import type { GrupoDetalheController } from '@/features/grupo-detalhe/grupo-detalhe.controller';
import { categoryOption, GROUP_ROLE_LABELS, groupPlace } from '@/features/grupos/group-labels';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

export function GrupoDetalheHeaderSection({ controller: c }: { controller: GrupoDetalheController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const group = c.group;
  if (!group) return null;

  const category = categoryOption(group.category);
  const place = groupPlace(group);

  const actions: { key: string; icon: IconName; label: string; onPress: () => void; danger?: boolean }[] = [];
  if (c.readable && !group.isOpen) {
    actions.push({
      key: 'members',
      icon: 'account-multiple-outline',
      label: c.isModerator ? t('Participantes e pedidos') : t('Participantes'),
      onPress: c.openMembers,
    });
  }
  if (c.isManager && !group.closed) {
    actions.push({ key: 'edit', icon: 'pencil-outline', label: t('Editar'), onPress: c.editGroup });
    actions.push({ key: 'close', icon: 'lock-outline', label: t('Encerrar'), onPress: c.closeGroup });
  }
  if (c.isOwner) {
    actions.push({ key: 'delete', icon: 'trash-can-outline', label: t('Excluir'), onPress: c.deleteGroup, danger: true });
  }
  if (!c.isOwner) {
    actions.push({ key: 'report', icon: 'flag-outline', label: t('Denunciar grupo'), onPress: c.reportGroup });
  }

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        {group.photoUrl ? (
          <Image
            source={{ uri: group.photoUrl }}
            style={styles.photo}
            contentFit="cover"
            transition={160}
            cachePolicy="memory-disk"
          />
        ) : (
          <View style={[styles.photo, styles.iconBox]}>
            <MaterialCommunityIcons name={category?.icon ?? 'account-group-outline'} size={32} color={brand.blue} />
          </View>
        )}
        <View style={styles.titleBox}>
          <Text style={styles.name} accessibilityRole="header">
            {group.name}
          </Text>
          <Text style={styles.meta}>
            {[category ? t(category.label) : null, place].filter(Boolean).join(' · ')}
          </Text>
          <Text style={styles.meta}>
            {group.memberCount === 1
              ? t('1 participante')
              : t('{count} participantes', { count: group.memberCount })}
            {group.myRole ? ` · ${t(GROUP_ROLE_LABELS[group.myRole])}` : ''}
          </Text>
        </View>
      </View>

      {group.description ? <Text style={styles.description}>{group.description}</Text> : null}

      {group.closed ? (
        <View style={styles.banner}>
          <MaterialCommunityIcons name="lock-outline" size={18} color={brand.textMuted} />
          <Text style={styles.bannerText}>{t('Grupo encerrado: as mensagens ficam só para leitura.')}</Text>
        </View>
      ) : null}

      {c.joinState === 'join' || c.joinState === 'request' ? (
        <BrandButton
          label={c.joinState === 'request' ? t('Pedir para entrar') : t('Entrar no grupo')}
          variant="blue"
          onPress={c.join}
          loading={c.joining}
        />
      ) : null}
      {c.joinState === 'pending' ? (
        <View style={styles.pendingBox}>
          <Text style={styles.pendingText}>
            {t('Pedido enviado. Quem administra o grupo vai analisar.')}
          </Text>
          <BrandButton label={t('Cancelar pedido')} variant="outline" onPress={c.leave} loading={c.leaving} />
        </View>
      ) : null}

      {actions.length > 0 ? (
        <View style={styles.actions}>
          {actions.map((action) => (
            <Pressable
              key={action.key}
              onPress={action.onPress}
              accessibilityRole="button"
              style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
            >
              <MaterialCommunityIcons
                name={action.icon}
                size={18}
                color={action.danger ? brand.orangeText : brand.blue}
              />
              <Text style={[styles.actionLabel, action.danger && styles.actionDanger]}>{action.label}</Text>
            </Pressable>
          ))}
          {c.joinState === 'member' && !c.isOwner ? (
            <Pressable
              onPress={c.leave}
              accessibilityRole="button"
              style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
            >
              <MaterialCommunityIcons name="exit-run" size={18} color={brand.textMuted} />
              <Text style={[styles.actionLabel, styles.actionMuted]}>{t('Sair do grupo')}</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    card: {
      gap: 14,
      padding: 16,
      borderRadius: Radius.xl,
      backgroundColor: brand.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
      ...Elevation.card(brand),
    },
    top: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
    },
    photo: {
      width: 72,
      height: 72,
      borderRadius: Radius.lg,
      backgroundColor: brand.fieldBackground,
    },
    iconBox: {
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
    },
    titleBox: {
      flex: 1,
      gap: 3,
    },
    name: {
      fontSize: 20,
      fontWeight: '800',
      color: brand.textDark,
    },
    meta: {
      fontSize: 13,
      color: brand.textMuted,
    },
    description: {
      fontSize: 15,
      lineHeight: 22,
      color: brand.textDark,
    },
    banner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      padding: 10,
      borderRadius: Radius.md,
      backgroundColor: brand.fieldBackground,
    },
    bannerText: {
      flex: 1,
      fontSize: 13,
      color: brand.textMuted,
    },
    pendingBox: {
      gap: 10,
    },
    pendingText: {
      fontSize: 14,
      color: brand.orangeText,
      fontWeight: '600',
    },
    actions: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    action: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      minHeight: 38,
      paddingHorizontal: 12,
      borderRadius: Radius.pill,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
      backgroundColor: brand.fieldBackground,
    },
    actionPressed: {
      opacity: 0.75,
    },
    actionLabel: {
      fontSize: 13,
      fontWeight: '600',
      color: brand.blue,
    },
    actionDanger: {
      color: brand.orangeText,
    },
    actionMuted: {
      color: brand.textMuted,
    },
  });
}

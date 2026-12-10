import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Radius, type BrandColors } from '@/constants/brand';
import { Elevation } from '@/constants/theme';
import { categoryOption, GROUP_ROLE_LABELS, groupPlace } from '@/features/grupos/group-labels';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import type { SupportGroup } from '@/services/grupos/grupos.types';

/** Cartão de um grupo nas listas (imagem ou ícone da categoria, nome, lugar e situação). */
export function GroupCard({ group, onPress }: { group: SupportGroup; onPress: () => void }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const category = categoryOption(group.category);
  const place = groupPlace(group);

  const status = group.isOpen
    ? t('Aberto a todas as contas')
    : group.closed
      ? t('Encerrado')
      : group.myStatus === 'pending'
        ? t('Pedido enviado')
        : group.myRole
          ? t(GROUP_ROLE_LABELS[group.myRole])
          : group.requiresApproval
            ? t('Entrada com aprovação')
            : t('Entrada livre');

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={group.name}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      {group.photoUrl ? (
        <Image
          source={{ uri: group.photoUrl }}
          style={styles.photo}
          contentFit="cover"
          transition={160}
          cachePolicy="memory-disk"
          recyclingKey={group.photoUrl}
        />
      ) : (
        <View style={[styles.photo, styles.iconBox]}>
          <MaterialCommunityIcons
            name={group.isOpen ? 'account-heart-outline' : (category?.icon ?? 'account-group-outline')}
            size={26}
            color={brand.blue}
          />
        </View>
      )}
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>
          {group.name}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {[category ? t(category.label) : t('Grupo de apoio'), place].filter(Boolean).join(' · ')}
        </Text>
        <View style={styles.footer}>
          {group.isOpen ? null : (
            <Text style={styles.count}>
              {group.memberCount === 1
                ? t('1 participante')
                : t('{count} participantes', { count: group.memberCount })}
            </Text>
          )}
          <Text style={[styles.badge, group.myStatus === 'pending' && styles.badgePending]}>{status}</Text>
        </View>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={22} color={brand.textMuted} />
    </Pressable>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      padding: 14,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
      ...Elevation.card(brand),
    },
    pressed: {
      opacity: 0.85,
      transform: [{ scale: 0.99 }],
    },
    photo: {
      width: 56,
      height: 56,
      borderRadius: Radius.md,
      backgroundColor: brand.fieldBackground,
    },
    iconBox: {
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
    },
    body: {
      flex: 1,
      minWidth: 0,
      gap: 3,
    },
    name: {
      fontSize: 16,
      fontWeight: '700',
      color: brand.textDark,
    },
    meta: {
      fontSize: 13,
      color: brand.textMuted,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 2,
    },
    count: {
      fontSize: 12,
      color: brand.textMuted,
    },
    badge: {
      fontSize: 11,
      fontWeight: '700',
      color: brand.blue,
      textTransform: 'uppercase',
      letterSpacing: 0.4,
    },
    badgePending: {
      color: brand.orangeText,
    },
  });
}

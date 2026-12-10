import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { BrandEnter } from '@/components/brand-enter';
import { Radius, type BrandColors } from '@/constants/brand';
import { GROUP_CATEGORY_OPTIONS } from '@/features/grupos/group-labels';
import type { GruposController, GruposTab } from '@/features/grupos/grupos.controller';
import { GroupCard } from '@/features/grupos/sections/grupos-card';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

export function GruposListSection({ controller: c }: { controller: GruposController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const tabs: { key: GruposTab; label: string }[] = [
    { key: 'discover', label: t('Descobrir') },
    { key: 'mine', label: t('Meus grupos') },
  ];

  if (c.available === false) {
    return (
      <View style={styles.root}>
        <View style={styles.empty}>
          <MaterialCommunityIcons name="account-group-outline" size={36} color={brand.textMuted} />
          <Text style={styles.emptyTitle}>{t('Os novos grupos de apoio estão sendo ativados.')}</Text>
          <Text style={styles.emptyText}>
            {t('Enquanto isso, a conversa do grupo Apoio continua aberta a quem tem conta.')}
          </Text>
        </View>
        <BrandButton label={t('Abrir o grupo Apoio')} variant="blue" onPress={c.openSupportChat} />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <Text style={styles.intro}>
        {t('Grupos de apoio entre famílias, amigos e voluntários. Não substituem a polícia nem atendimento profissional.')}
      </Text>

      <View style={styles.tabs} accessibilityRole="tablist">
        {tabs.map((tab) => {
          const selected = c.tab === tab.key;
          return (
            <Pressable
              key={tab.key}
              onPress={() => c.setTab(tab.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              style={[styles.tab, selected && styles.tabSelected]}
            >
              <Text style={[styles.tabLabel, selected && styles.tabLabelSelected]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>

      {c.tab === 'discover' ? (
        <View style={styles.filters}>
          <View style={styles.searchRow}>
            <View style={[styles.search, styles.searchGrow]}>
              <MaterialCommunityIcons name="magnify" size={20} color={brand.textMuted} />
              <TextInput
                value={c.query}
                onChangeText={c.setQuery}
                placeholder={t('Buscar por nome ou assunto')}
                placeholderTextColor={brand.placeholder}
                style={styles.searchInput}
                accessibilityLabel={t('Buscar por nome ou assunto')}
                returnKeyType="search"
              />
            </View>
            <View style={[styles.search, styles.cityBox]}>
              <MaterialCommunityIcons name="map-marker-outline" size={18} color={brand.textMuted} />
              <TextInput
                value={c.city}
                onChangeText={c.setCity}
                placeholder={t('Cidade')}
                placeholderTextColor={brand.placeholder}
                style={styles.searchInput}
                accessibilityLabel={t('Cidade')}
              />
            </View>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            {GROUP_CATEGORY_OPTIONS.map((option) => {
              const selected = c.category === option.value;
              return (
                <Pressable
                  key={option.value}
                  onPress={() => c.toggleCategory(option.value)}
                  accessibilityRole="button"
                  accessibilityLabel={t(option.label)}
                  accessibilityState={{ selected }}
                  style={[styles.chip, selected && styles.chipSelected]}
                >
                  <MaterialCommunityIcons
                    name={option.icon}
                    size={16}
                    color={selected ? brand.onPrimary : brand.blue}
                  />
                  <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>{t(option.label)}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      ) : null}

      <BrandButton label={t('Criar um grupo')} variant="blue" trailingIcon="plus" onPress={c.createGroup} />

      {c.loading ? (
        <ActivityIndicator style={styles.loading} color={brand.blue} />
      ) : c.failed ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>{t('Não foi possível carregar os grupos.')}</Text>
          <BrandButton label={t('Tentar de novo')} variant="outline" onPress={c.refresh} />
        </View>
      ) : c.groups.length === 0 ? (
        <View style={styles.empty}>
          <MaterialCommunityIcons name="account-group-outline" size={36} color={brand.textMuted} />
          <Text style={styles.emptyTitle}>
            {c.tab === 'mine' ? t('Você ainda não participa de nenhum grupo.') : t('Nenhum grupo encontrado.')}
          </Text>
          <Text style={styles.emptyText}>
            {t('Crie um grupo para a sua cidade, bairro ou assunto e convide quem pode ajudar.')}
          </Text>
        </View>
      ) : (
        <View style={styles.list}>
          {c.groups.map((group, index) => (
            <BrandEnter key={group.id} index={Math.min(index, 6)}>
              <GroupCard group={group} onPress={() => c.openGroup(group)} />
            </BrandEnter>
          ))}
        </View>
      )}
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    root: {
      gap: 16,
    },
    intro: {
      fontSize: 14,
      lineHeight: 20,
      color: brand.textMuted,
    },
    tabs: {
      flexDirection: 'row',
      padding: 4,
      borderRadius: Radius.pill,
      backgroundColor: brand.fieldBackground,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
    },
    tab: {
      flex: 1,
      minHeight: 40,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: Radius.pill,
    },
    tabSelected: {
      backgroundColor: brand.blue,
    },
    tabLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: brand.textDark,
    },
    tabLabelSelected: {
      color: brand.onPrimary,
    },
    filters: {
      gap: 10,
    },
    searchRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    search: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      minHeight: 46,
      paddingHorizontal: 12,
      borderRadius: Radius.md,
      backgroundColor: brand.fieldBackground,
      borderWidth: 1,
      borderColor: brand.fieldBorder,
    },
    searchGrow: {
      flexGrow: 2,
      flexBasis: 220,
    },
    cityBox: {
      flexGrow: 1,
      flexBasis: 140,
    },
    searchInput: {
      flex: 1,
      minWidth: 0,
      fontSize: 15,
      color: brand.textDark,
      paddingVertical: 10,
    },
    chips: {
      gap: 8,
      paddingRight: 8,
    },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      minHeight: 36,
      paddingHorizontal: 12,
      borderRadius: Radius.pill,
      borderWidth: 1,
      borderColor: brand.blue,
      backgroundColor: brand.surface,
    },
    chipSelected: {
      backgroundColor: brand.blue,
    },
    chipLabel: {
      fontSize: 13,
      fontWeight: '600',
      color: brand.blue,
    },
    chipLabelSelected: {
      color: brand.onPrimary,
    },
    loading: {
      marginTop: 24,
    },
    list: {
      gap: 12,
    },
    empty: {
      alignItems: 'center',
      gap: 10,
      paddingVertical: 28,
      paddingHorizontal: 12,
    },
    emptyTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: brand.textDark,
      textAlign: 'center',
    },
    emptyText: {
      fontSize: 14,
      lineHeight: 20,
      color: brand.textMuted,
      textAlign: 'center',
    },
  });
}

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useMemo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { BrandField } from '@/components/brand-field';
import { Radius, type BrandColors } from '@/constants/brand';
import type { GrupoNovoController } from '@/features/grupo-novo/grupo-novo.controller';
import { GROUP_CATEGORY_OPTIONS } from '@/features/grupos/group-labels';
import { useBrand } from '@/lib/brand-theme';
import { GROUP_DESCRIPTION_MAX, GROUP_NAME_MAX, GROUP_PLACE_MAX } from '@/lib/group-rules';
import { useT } from '@/lib/i18n';

export function GrupoNovoFormSection({ controller: c }: { controller: GrupoNovoController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);

  if (c.loadingExisting) {
    return <ActivityIndicator style={styles.loading} color={brand.blue} />;
  }

  return (
    <View style={styles.root}>
      <View style={styles.notice}>
        <MaterialCommunityIcons name="shield-account-outline" size={22} color={brand.blue} />
        <Text style={styles.noticeText}>
          {t('O grupo aparece na busca para quem tem conta. Não coloque telefone, endereço ou documentos de ninguém: combinem por mensagem dentro do grupo.')}
        </Text>
      </View>

      <View style={styles.photoRow}>
        <Pressable
          onPress={c.pickPhoto}
          accessibilityRole="button"
          accessibilityLabel={t('Escolher imagem do grupo')}
          style={styles.photoBox}
        >
          {c.photoUri ? (
            <Image source={{ uri: c.photoUri }} style={styles.photo} contentFit="cover" transition={160} />
          ) : (
            <MaterialCommunityIcons name="image-plus" size={28} color={brand.blue} />
          )}
        </Pressable>
        <View style={styles.photoText}>
          <Text style={styles.label}>{t('Imagem do grupo (opcional)')}</Text>
          <Text style={styles.hint}>{t('PNG ou JPG, até 1 MB. Evite fotos de crianças e de documentos.')}</Text>
          {c.photoUri ? (
            <Pressable onPress={c.removePhoto} accessibilityRole="button" hitSlop={8}>
              <Text style={styles.link}>{t('Remover imagem')}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      <BrandField
        label={t('Nome do grupo')}
        value={c.name}
        onChangeText={c.setName}
        placeholder={t('Ex.: Famílias do Barreiro')}
        required
        maxLength={GROUP_NAME_MAX}
        error={c.errors.name}
      />

      <View style={styles.field}>
        <Text style={styles.label}>{t('Descrição')}</Text>
        <TextInput
          value={c.description}
          onChangeText={c.setDescription}
          placeholder={t('Para quem é o grupo e como ele ajuda.')}
          placeholderTextColor={brand.placeholder}
          multiline
          maxLength={GROUP_DESCRIPTION_MAX}
          style={[styles.textArea, c.errors.description ? styles.inputError : null]}
          accessibilityLabel={t('Descrição')}
        />
        <Text style={styles.counter}>
          {c.description.length}/{GROUP_DESCRIPTION_MAX}
        </Text>
        {c.errors.description ? <Text style={styles.error}>{c.errors.description}</Text> : null}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>
          {t('Assunto')} <Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.categories}>
          {GROUP_CATEGORY_OPTIONS.map((option) => {
            const selected = c.category === option.value;
            return (
              <Pressable
                key={option.value}
                onPress={() => c.setCategory(option.value)}
                accessibilityRole="radio"
                accessibilityLabel={t(option.label)}
                accessibilityState={{ checked: selected }}
                style={[styles.category, selected && styles.categorySelected]}
              >
                <MaterialCommunityIcons
                  name={option.icon}
                  size={20}
                  color={selected ? brand.onPrimary : brand.blue}
                />
                <Text style={[styles.categoryLabel, selected && styles.categoryLabelSelected]}>
                  {t(option.label)}
                </Text>
              </Pressable>
            );
          })}
        </View>
        {c.errors.category ? <Text style={styles.error}>{c.errors.category}</Text> : null}
      </View>

      <BrandField
        label={t('Cidade')}
        value={c.city}
        onChangeText={c.setCity}
        placeholder={t('Ex.: Belo Horizonte')}
        required
        maxLength={GROUP_PLACE_MAX}
        error={c.errors.city}
      />
      <View style={styles.row}>
        <View style={styles.rowItem}>
          <BrandField
            label={t('Bairro ou região')}
            value={c.neighborhood}
            onChangeText={c.setNeighborhood}
            placeholder={t('Ex.: Barreiro')}
            maxLength={GROUP_PLACE_MAX}
            error={c.errors.neighborhood}
          />
        </View>
        <View style={styles.stateItem}>
          <BrandField
            label={t('Estado')}
            value={c.state}
            onChangeText={c.setState}
            placeholder={t('Ex.: MG')}
            autoCapitalize="characters"
            maxLength={GROUP_PLACE_MAX}
          />
        </View>
      </View>

      <View style={styles.switchRow}>
        <View style={styles.switchText}>
          <Text style={styles.label}>{t('Aprovar quem pede para entrar')}</Text>
          <Text style={styles.hint}>
            {t('Recomendado. Você (ou um moderador) aprova cada pessoa antes de ela ver as mensagens.')}
          </Text>
        </View>
        <Switch
          value={c.requiresApproval}
          onValueChange={c.setRequiresApproval}
          trackColor={{ true: brand.blue, false: brand.divider }}
          accessibilityLabel={t('Aprovar quem pede para entrar')}
        />
      </View>

      <BrandButton
        label={c.editing ? t('Salvar alterações') : t('Criar grupo')}
        variant="blue"
        onPress={c.submit}
        loading={c.saving}
      />
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    root: {
      gap: 18,
    },
    loading: {
      marginTop: 32,
    },
    notice: {
      flexDirection: 'row',
      gap: 12,
      padding: 14,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
    },
    noticeText: {
      flex: 1,
      fontSize: 14,
      lineHeight: 20,
      color: brand.textDark,
    },
    photoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
    },
    photoBox: {
      width: 84,
      height: 84,
      borderRadius: Radius.lg,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      backgroundColor: brand.fieldBackground,
      borderWidth: 1,
      borderStyle: 'dashed',
      borderColor: brand.fieldBorder,
    },
    photo: {
      width: '100%',
      height: '100%',
    },
    photoText: {
      flex: 1,
      gap: 4,
    },
    field: {
      gap: 6,
    },
    label: {
      fontSize: 14,
      fontWeight: '600',
      color: brand.textDark,
    },
    required: {
      color: brand.error,
    },
    hint: {
      fontSize: 13,
      lineHeight: 18,
      color: brand.textMuted,
    },
    link: {
      fontSize: 14,
      fontWeight: '600',
      color: brand.blue,
    },
    textArea: {
      minHeight: 110,
      padding: 12,
      borderRadius: Radius.md,
      borderWidth: 1,
      borderColor: brand.fieldBorder,
      backgroundColor: brand.fieldBackground,
      color: brand.textDark,
      fontSize: 15,
      textAlignVertical: 'top',
    },
    inputError: {
      borderColor: brand.error,
    },
    counter: {
      alignSelf: 'flex-end',
      fontSize: 12,
      color: brand.textMuted,
    },
    error: {
      fontSize: 13,
      color: brand.error,
    },
    categories: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    category: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      minHeight: 44,
      paddingHorizontal: 14,
      borderRadius: Radius.pill,
      borderWidth: 1,
      borderColor: brand.blue,
      backgroundColor: brand.surface,
    },
    categorySelected: {
      backgroundColor: brand.blue,
    },
    categoryLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: brand.blue,
    },
    categoryLabelSelected: {
      color: brand.onPrimary,
    },
    row: {
      flexDirection: 'row',
      gap: 12,
    },
    rowItem: {
      flex: 2,
    },
    stateItem: {
      flex: 1,
    },
    switchRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      padding: 14,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
    },
    switchText: {
      flex: 1,
      gap: 4,
    },
  });
}

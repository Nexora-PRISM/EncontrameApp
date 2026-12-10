import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandMark } from '@/components/brand-mark';
import { Radius, type BrandColors } from '@/constants/brand';
import { Elevation, PageGutter } from '@/constants/theme';
import type { InicioController } from '@/features/inicio/inicio.controller';
import { useHomeChrome } from '@/features/inicio/home-chrome';
import { AppInfo } from '@/lib/app-info';
import { useBrand, useBrandColorScheme } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import { hexToRgba } from '@/lib/map-style';

interface InicioHeaderSectionProps {
  controller: InicioController;
}

/**
 * Topo do Início (celular): avatar da conta (abre o perfil, ou o login), logo e busca.
 * A faixa usa a cor do tema — ver `useHomeChrome`.
 */
export function InicioHeaderSection({ controller }: InicioHeaderSectionProps) {
  const t = useT();
  const brand = useBrand();
  const chrome = useHomeChrome();
  const onLight = useBrandColorScheme() === 'light';
  const styles = useMemo(
    () => makeStyles(brand, chrome.ink, chrome.glass, onLight),
    [brand, chrome.glass, chrome.ink, onLight],
  );
  const { loggedIn } = controller;

  return (
    <View style={styles.wrap}>
      <View style={styles.topRow}>
        <Pressable
          onPress={controller.goToProfileOrLogin}
          hitSlop={6}
          style={({ pressed }) => [styles.avatarButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={loggedIn ? t('Meu perfil') : t('Entrar')}
        >
          <View style={styles.avatar}>
            {loggedIn ? (
              <Text style={styles.avatarText}>{controller.userInitials}</Text>
            ) : (
              <MaterialCommunityIcons name="account" size={26} color={brand.navy} />
            )}
          </View>
        </Pressable>

        <View style={styles.brandRow} accessibilityRole="header" accessibilityLabel={AppInfo.name}>
          <BrandMark style={styles.mark} />
          <Text style={styles.brandName}>{AppInfo.name}</Text>
        </View>

        <Pressable
          onPress={controller.goToAllPeople}
          hitSlop={6}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={t('Buscar pessoas')}
        >
          <MaterialCommunityIcons name="magnify" size={24} color={chrome.ink} />
        </Pressable>
      </View>
    </View>
  );
}

function makeStyles(brand: BrandColors, ink: string, glass: string, onLight: boolean) {
  return StyleSheet.create({
    wrap: {
      paddingHorizontal: PageGutter - 8,
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      minHeight: 52,
    },
    iconButton: {
      width: 44,
      height: 44,
      borderRadius: Radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: onLight ? brand.surface : glass,
      borderWidth: onLight ? 1 : 0,
      borderColor: brand.divider,
      ...(onLight ? Elevation.card(brand) : null),
    },
    pressed: {
      opacity: 0.75,
    },
    brandRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    mark: {
      width: 32,
      height: 32,
    },
    brandName: {
      fontSize: 21,
      fontWeight: '700',
      letterSpacing: -0.3,
      color: ink,
    },
    avatarButton: {
      width: 46,
      height: 46,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatar: {
      width: 42,
      height: 42,
      borderRadius: 21,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: brand.cream,
      borderWidth: 1.5,
      borderColor: hexToRgba(brand.orange, 0.55),
    },
    avatarText: {
      fontSize: 15,
      fontWeight: '800',
      color: brand.navy,
    },
  });
}

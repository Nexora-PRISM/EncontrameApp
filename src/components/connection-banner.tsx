import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Radius, type BrandColors } from '@/constants/brand';
import { Elevation } from '@/constants/theme';
import { useBrand } from '@/lib/brand-theme';
import { hasConnectionProblem, reportConnectionOk, subscribeConnection } from '@/lib/connection-events';
import { useT } from '@/lib/i18n';

/** Espera um pouco antes de aparecer: a nova tentativa automática costuma resolver sozinha. */
const SHOW_DELAY_MS = 2500;

/**
 * Faixa discreta "Sem conexão com o servidor" no topo, no lugar do modal "Algo deu errado"
 * para leituras que falham por rede. Some sozinha quando uma chamada volta a funcionar.
 */
export function ConnectionBanner() {
  const t = useT();
  const brand = useBrand();
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const [visible, setVisible] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const apply = (problem: boolean) => {
      if (timer.current) {
        clearTimeout(timer.current);
        timer.current = null;
      }
      if (!problem) {
        setVisible(false);
        return;
      }
      timer.current = setTimeout(() => setVisible(true), SHOW_DELAY_MS);
    };
    if (hasConnectionProblem()) apply(true);
    const unsubscribe = subscribeConnection(apply);
    return () => {
      unsubscribe();
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  if (!visible) return null;

  const retry = async () => {
    setRetrying(true);
    try {
      await queryClient.refetchQueries({ type: 'active' });
    } finally {
      setRetrying(false);
    }
  };

  return (
    <Animated.View
      entering={FadeInUp.duration(220)}
      exiting={FadeOutUp.duration(180)}
      style={[styles.wrap, { top: insets.top + 8 }]}
      pointerEvents="box-none"
    >
      <View style={styles.banner} accessibilityRole="alert" accessibilityLiveRegion="polite">
        <MaterialCommunityIcons name="cloud-off-outline" size={20} color={brand.safetyNote} />
        <Text style={styles.text} numberOfLines={2}>
          {t('Sem conexão com o servidor. Suas informações continuam salvas.')}
        </Text>
        <Pressable
          onPress={() => void retry()}
          disabled={retrying}
          hitSlop={8}
          accessibilityRole="button"
          style={({ pressed }) => [styles.action, (pressed || retrying) && styles.pressed]}
        >
          <Text style={styles.actionText}>{retrying ? t('Tentando…') : t('Tentar de novo')}</Text>
        </Pressable>
        <Pressable
          onPress={() => {
            setVisible(false);
            reportConnectionOk();
          }}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={t('Fechar')}
        >
          <MaterialCommunityIcons name="close" size={18} color={brand.textMuted} />
        </Pressable>
      </View>
    </Animated.View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    wrap: {
      position: 'absolute',
      left: 12,
      right: 12,
      alignItems: 'center',
      zIndex: 50,
    },
    banner: {
      width: '100%',
      maxWidth: 560,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingVertical: 10,
      paddingHorizontal: 14,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
      ...Elevation.floating(brand),
    },
    text: {
      flex: 1,
      fontSize: 13,
      lineHeight: 18,
      color: brand.textDark,
    },
    action: {
      paddingVertical: 6,
      paddingHorizontal: 10,
      borderRadius: Radius.pill,
      backgroundColor: brand.fieldBackground,
    },
    pressed: {
      opacity: 0.7,
    },
    actionText: {
      fontSize: 13,
      fontWeight: '700',
      color: brand.blue,
    },
  });
}

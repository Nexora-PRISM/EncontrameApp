import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { type BrandColors, Radius } from '@/constants/brand';
import { DemoNotice, makeNextStyles, NextOff } from '@/features/next/sections/next-ui';
import { NEXT_DEMO_NOTICE } from '@/features/next/next-labels';
import type { NovidadesController } from '@/features/next/novidades.controller';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

export function NovidadesSection({ controller: c }: { controller: NovidadesController }) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeNextStyles(brand), [brand]);
  const styles = useMemo(() => makeStyles(brand), [brand]);
  if (!c.enabled) return <NextOff />;
  return (
    <View style={shared.gap}>
      <Text style={shared.muted}>{t('O que está sendo preparado para as próximas versões. Toque para experimentar.')}</Text>
      <DemoNotice text={t(NEXT_DEMO_NOTICE)} />
      <View style={styles.list}>
        {c.modules.map((module, index) => (
          <Pressable
            key={module.route}
            onPress={() => c.open(module.route)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.row, index > 0 && styles.rowBorder, pressed && styles.pressed]}
          >
            <View style={styles.icon}>
              <MaterialCommunityIcons name={module.icon} size={22} color={brand.onPrimary} />
            </View>
            <View style={styles.texts}>
              <Text style={styles.title}>{t(module.title)}</Text>
              <Text style={styles.text}>{t(module.text)}</Text>
              {module.account && !c.loggedIn ? <Text style={styles.account}>{t('Pede login')}</Text> : null}
            </View>
            <MaterialCommunityIcons name="chevron-right" size={22} color={brand.textMuted} />
          </Pressable>
        ))}
      </View>
      <Text style={shared.small}>{t('Buscar pessoas desaparecidas, receber alertas e pedir ajuda continuam gratuitos.')}</Text>
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    list: {
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
      overflow: 'hidden',
    },
    row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 14 },
    rowBorder: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: brand.divider },
    pressed: { opacity: 0.85 },
    icon: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', backgroundColor: brand.navy },
    texts: { flex: 1, gap: 2 },
    title: { fontSize: 16, fontWeight: '700', color: brand.textDark },
    text: { fontSize: 14, lineHeight: 19, color: brand.textMuted },
    account: { fontSize: 12, fontWeight: '700', color: brand.orangeText, marginTop: 2 },
  });
}

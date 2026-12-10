import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useBrand, useBrandColorScheme } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import { hexToRgba } from '@/lib/map-style';
import { useSafeBack } from '@/lib/safe-back';
import { useTimedOpacity } from '@/lib/use-brand-transition';
import { useWideLayout } from '@/lib/use-wide-layout';

type Props = {
  title: string;
  onBack?: () => void;
  accessory?: ReactNode;
  /** Título e voltar sobre a foto do caso, em texto claro. */
  onPhoto?: boolean;
};

export function ScreenHeader({ title, onBack, accessory, onPhoto = false }: Props) {
  const t = useT();
  const brand = useBrand();
  const { control } = useWideLayout();
  const defaultBack = useSafeBack('/inicio');
  const handleBack = onBack ?? defaultBack;
  const [highlighted, setHighlighted] = useState(false);
  const opacityStyle = useTimedOpacity(highlighted ? 0.85 : 1);
  const scheme = useBrandColorScheme();
  const ink = onPhoto ? brand.onPrimary : brand.textDark;
  /** Título em marinho no claro; no escuro, texto claro. */
  const titleColor = onPhoto || scheme === 'dark' ? ink : brand.navy;

  return (
    <View style={styles.header}>
      <Pressable
        onPress={handleBack}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel={t('Voltar')}
        onPressIn={() => setHighlighted(true)}
        onPressOut={() => setHighlighted(false)}
        onHoverIn={() => setHighlighted(true)}
        onHoverOut={() => setHighlighted(false)}
      >
        <Animated.View
          style={[
            styles.backButton,
            onPhoto
              ? { backgroundColor: hexToRgba(brand.navyDeep, 0.35) }
              : { backgroundColor: brand.surface, borderColor: brand.divider, borderWidth: 1 },
            opacityStyle,
          ]}
        >
          <MaterialCommunityIcons name="chevron-left" size={26} color={ink} />
        </Animated.View>
      </Pressable>
      <Text
        style={[styles.title, { color: titleColor, fontSize: control.headerTitle }]}
        numberOfLines={1}
      >
        {title}
      </Text>
      {accessory}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  /** Voltar num círculo claro com borda fina (sobre a foto, um círculo escuro translúcido). */
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flexShrink: 1,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
});

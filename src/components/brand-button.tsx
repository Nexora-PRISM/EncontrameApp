import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Radius, type BrandColors } from '@/constants/brand';
import { Elevation, type ControlMetrics } from '@/constants/theme';
import { useBrand, useBrandColorScheme } from '@/lib/brand-theme';
import { useWideLayout } from '@/lib/use-wide-layout';

type Variant = 'orange' | 'blue' | 'outline';

/** Resultado de uma ação: mostra o ícone por um instante, sem trocar o texto do botão. */
export type BrandButtonFeedback = 'success' | 'error' | null;

type Props = {
  label: string;
  /** Pode devolver uma Promise: o botão mostra o carregamento até ela terminar. */
  onPress?: () => unknown;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  trailingIcon?: keyof typeof MaterialCommunityIcons.glyphMap;
  /** Ícone de sucesso (check) ou erro (alerta) ao lado do texto. */
  feedback?: BrandButtonFeedback;
  /** Estilo do miolo (altura, fundo, borda). */
  style?: StyleProp<ViewStyle>;
  /** Estilo do toque — útil para o botão acompanhar o conteúdo no desktop. */
  containerStyle?: StyleProp<ViewStyle>;
};

/** Toques repetidos dentro deste intervalo são ignorados (evita envio em dobro). */
const DOUBLE_TAP_GUARD_MS = 600;
const PRESSED_SCALE = 0.97;
const SPRING = { damping: 18, stiffness: 320, mass: 0.6 } as const;

function isPromise(value: unknown): value is Promise<unknown> {
  return (
    value != null &&
    typeof value === 'object' &&
    typeof (value as { then?: unknown }).then === 'function'
  );
}

export function BrandButton({
  label,
  onPress,
  variant = 'orange',
  loading = false,
  disabled = false,
  trailingIcon,
  feedback = null,
  style,
  containerStyle,
}: Props) {
  const brand = useBrand();
  const { control } = useWideLayout();
  const reduceMotion = useReducedMotion();
  const styles = useMemo(() => makeStyles(brand, control), [brand, control]);
  const isOutline = variant === 'outline';
  const bg = variant === 'orange' ? brand.orange : variant === 'blue' ? brand.blue : brand.surface;
  const scheme = useBrandColorScheme();
  /** Secundário: fundo claro, borda fina neutra e texto marinho (no escuro, texto claro). */
  const textColor = isOutline ? (scheme === 'light' ? brand.navy : brand.textDark) : brand.onPrimary;

  const [running, setRunning] = useState(false);
  const [hovered, setHovered] = useState(false);
  const lastPress = useRef(0);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const busy = loading || running;
  const isInactive = disabled || busy;

  const scale = useSharedValue(1);
  const dim = useSharedValue(1);

  useEffect(() => {
    dim.value = withTiming(disabled ? 0.45 : 1, { duration: 180 });
  }, [disabled, dim]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: dim.value,
    transform: [{ scale: scale.value }],
  }));

  const pressIn = () => {
    if (isInactive) return;
    scale.set(reduceMotion ? PRESSED_SCALE : withSpring(PRESSED_SCALE, SPRING));
  };
  const pressOut = () => {
    scale.set(reduceMotion ? 1 : withSpring(1, SPRING));
  };

  const handlePress = () => {
    if (isInactive || !onPress) return;
    const now = Date.now();
    if (now - lastPress.current < DOUBLE_TAP_GUARD_MS) return;
    lastPress.current = now;
    const result = onPress();
    if (isPromise(result)) {
      setRunning(true);
      void result.finally(() => {
        if (mounted.current) setRunning(false);
      });
    }
  };

  const feedbackIcon =
    feedback === 'success' ? 'check-circle' : feedback === 'error' ? 'alert-circle' : null;

  return (
    <Pressable
      onPress={handlePress}
      disabled={isInactive}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isInactive, busy }}
      onPressIn={pressIn}
      onPressOut={pressOut}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={containerStyle}
    >
      <Animated.View
        style={[
          styles.base,
          { backgroundColor: bg },
          isOutline ? styles.outline : styles.filled,
          hovered && !isInactive ? (isOutline ? styles.outlineHover : styles.filledHover) : null,
          animatedStyle,
          style,
        ]}
      >
        {busy ? (
          <ActivityIndicator color={textColor} />
        ) : (
          <View style={styles.content}>
            {feedbackIcon ? (
              <MaterialCommunityIcons name={feedbackIcon} size={control.icon} color={textColor} />
            ) : null}
            <Text style={[styles.label, { color: textColor }]} numberOfLines={2}>
              {label}
            </Text>
            {trailingIcon ? (
              <MaterialCommunityIcons name={trailingIcon} size={control.icon} color={textColor} />
            ) : null}
          </View>
        )}
      </Animated.View>
    </Pressable>
  );
}

function makeStyles(brand: BrandColors, control: ControlMetrics) {
  return StyleSheet.create({
    base: {
      minHeight: control.buttonHeight,
      borderRadius: Radius.md,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: control.buttonPadH,
      paddingVertical: 8,
    },
    filled: {
      ...Elevation.raised(brand),
    },
    filledHover: {
      ...Elevation.floating(brand),
    },
    outline: {
      borderWidth: 1,
      borderColor: brand.fieldBorder,
    },
    outlineHover: {
      backgroundColor: brand.fieldBackground,
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    label: {
      fontSize: control.buttonFont,
      fontWeight: '700',
      letterSpacing: 0.2,
      textAlign: 'center',
      flexShrink: 1,
    },
  });
}

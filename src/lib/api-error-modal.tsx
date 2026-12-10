import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { Radius, type BrandColors } from '@/constants/brand';
import { Elevation, PageGutter } from '@/constants/theme';
import { setApiErrorHandler } from '@/lib/api-error-events';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

/** Modal global: qualquer falha da API aparece aqui (o Alert nativo não funciona no web). */
export function ApiErrorModalProvider({ children }: { children: ReactNode }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setApiErrorHandler((next) => setMessage(next));
    return () => setApiErrorHandler(null);
  }, []);

  return (
    <>
      {children}
      <Modal
        transparent
        visible={message != null}
        animationType="fade"
        onRequestClose={() => setMessage(null)}
      >
        <View style={styles.backdrop}>
          <View style={styles.card} accessibilityViewIsModal>
            <View style={styles.icon}>
              <MaterialCommunityIcons name="alert-circle-outline" size={26} color={brand.safetyNote} />
            </View>
            <Text style={styles.title}>{t('Algo deu errado')}</Text>
            <Text style={styles.body}>{message}</Text>
            <BrandButton label={t('Entendi')} onPress={() => setMessage(null)} />
          </View>
        </View>
      </Modal>
    </>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: brand.overlay,
      justifyContent: 'center',
      padding: PageGutter,
    },
    card: {
      width: '100%',
      maxWidth: 440,
      alignSelf: 'center',
      backgroundColor: brand.surface,
      borderRadius: Radius.xl,
      padding: PageGutter,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
      ...Elevation.floating(brand),
    },
    icon: {
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: brand.fieldBackground,
      marginBottom: 12,
    },
    title: {
      fontSize: 20,
      fontWeight: '700',
      color: brand.textDark,
      marginBottom: 12,
    },
    body: {
      fontSize: 15,
      lineHeight: 22,
      color: brand.textMuted,
      marginBottom: 20,
    },
  });
}

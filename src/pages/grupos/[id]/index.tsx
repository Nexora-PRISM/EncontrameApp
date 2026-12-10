import { useMemo } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ContentShell } from '@/components/content-shell';
import { ScreenHeader } from '@/components/screen-header';
import { type BrandColors } from '@/constants/brand';
import { useGrupoDetalheController } from '@/features/grupo-detalhe/grupo-detalhe.controller';
import { GrupoDetalheHeaderSection } from '@/features/grupo-detalhe/sections/grupo-detalhe-header-section';
import { GrupoDetalhePostsSection } from '@/features/grupo-detalhe/sections/grupo-detalhe-posts-section';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

export default function GrupoDetalhePage() {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const controller = useGrupoDetalheController();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <ContentShell style={styles.shell} maxWidth={760}>
            <ScreenHeader title={t('Grupo de apoio')} onBack={controller.goBack} />
            {controller.loading ? (
              <ActivityIndicator style={styles.loading} color={brand.blue} />
            ) : controller.notFound || !controller.group ? (
              <View style={styles.empty}>
                <Text style={styles.emptyText}>{t('Este grupo não está mais disponível.')}</Text>
              </View>
            ) : (
              <>
                <GrupoDetalheHeaderSection controller={controller} />
                <GrupoDetalhePostsSection controller={controller} />
              </>
            )}
          </ContentShell>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: brand.white,
    },
    flex: {
      flex: 1,
    },
    scroll: {
      paddingBottom: 40,
    },
    shell: {
      gap: 16,
    },
    loading: {
      marginTop: 32,
    },
    empty: {
      paddingVertical: 32,
      alignItems: 'center',
    },
    emptyText: {
      fontSize: 15,
      color: brand.textMuted,
      textAlign: 'center',
    },
  });
}

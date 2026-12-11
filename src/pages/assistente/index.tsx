import { useMemo, useRef } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ContentShell } from '@/components/content-shell';
import { ScreenHeader } from '@/components/screen-header';
import { type BrandColors } from '@/constants/brand';
import { NextOff } from '@/features/next/sections/next-ui';
import { useAssistenteController } from '@/features/next/assistente.controller';
import { AssistenteComposer, AssistenteMessages } from '@/features/next/sections/assistente-section';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

/** "/assistente" — assistente de orientação com respostas prontas, sem IA (Encontra-me NEXT, demonstração). */
export default function AssistentePage() {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const controller = useAssistenteController();
  const scrollRef = useRef<ScrollView>(null);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
          <ContentShell style={styles.shell} maxWidth={720}>
            <ScreenHeader title={t('Assistente de orientação')} onBack={controller.goBack} />
            {controller.enabled ? <AssistenteMessages controller={controller} /> : <NextOff />}
          </ContentShell>
        </ScrollView>
        {controller.enabled ? (
          <ContentShell noGutter maxWidth={720}>
            <AssistenteComposer controller={controller} />
          </ContentShell>
        ) : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: brand.white },
    flex: { flex: 1 },
    scroll: { paddingBottom: 16 },
    shell: { gap: 16 },
  });
}

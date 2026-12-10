import { useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ContentShell } from '@/components/content-shell';
import { ScreenHeader } from '@/components/screen-header';
import { type BrandColors } from '@/constants/brand';
import { useGrupoMembrosController } from '@/features/grupo-membros/grupo-membros.controller';
import { GrupoMembrosListSection } from '@/features/grupo-membros/sections/grupo-membros-list-section';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

export default function GrupoMembrosPage() {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const controller = useGrupoMembrosController();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ContentShell style={styles.shell} maxWidth={760}>
          <ScreenHeader title={controller.group?.name ?? t('Participantes')} onBack={controller.goBack} />
          <GrupoMembrosListSection controller={controller} />
        </ContentShell>
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: brand.white,
    },
    scroll: {
      paddingBottom: 40,
    },
    shell: {
      gap: 12,
    },
  });
}

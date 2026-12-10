import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ContentShell } from '@/components/content-shell';
import { ScreenHeader } from '@/components/screen-header';
import { type BrandColors } from '@/constants/brand';
import { PageGutter } from '@/constants/theme';
import { SofiaPerfilHeroSection } from '@/features/sofia-perfil/sections/sofia-perfil-hero-section';
import { useSofiaPerfilController } from '@/features/sofia-perfil/sofia-perfil.controller';
import { SofiaThemeScope, useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

/** Tela da Sofia: as cores e o claro/escuro escolhidos para ela valem só aqui dentro. */
export default function SofiaPerfilPage() {
  return (
    <SofiaThemeScope>
      <SofiaPerfilPageContent />
    </SofiaThemeScope>
  );
}

function SofiaPerfilPageContent() {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const controller = useSofiaPerfilController();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ContentShell style={styles.shell} noGutter>
        <View style={styles.header}>
          <ScreenHeader title={t('Sofia')} onBack={controller.goBackToChat} />
        </View>
        <SofiaPerfilHeroSection controller={controller} />
      </ContentShell>
    </SafeAreaView>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: brand.white,
    },
    shell: {
      flex: 1,
    },
    header: {
      paddingHorizontal: PageGutter,
    },
  });
}

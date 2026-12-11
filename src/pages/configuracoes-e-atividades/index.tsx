import { useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomBar } from '@/components/bottom-bar';
import { ContentShell } from '@/components/content-shell';
import { ScreenHeader } from '@/components/screen-header';
import { type BrandColors } from '@/constants/brand';
import { type ActivityView, useAtividadesController } from '@/features/comercial/atividades.controller';
import { AtividadesSection } from '@/features/comercial/sections/atividades-section';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import { msg } from '@/lib/i18n-msg';

const TITLES: Record<ActivityView, string> = {
  menu: msg('Configurações e atividades'),
  salvos: msg('Salvos'),
  curtidas: msg('Curtidas'),
  seguindo: msg('Empresas que você segue'),
  beneficios: msg('Benefícios salvos'),
  regras: msg('Regras de publicidade'),
};

/** "/configuracoes-e-atividades" — menu da área comercial (exige conta; atualização futura, desligada em produção). */
export default function ConfiguracoesEAtividadesPage() {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const controller = useAtividadesController();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ContentShell style={styles.shell}>
          <ScreenHeader title={t(TITLES[controller.view])} onBack={controller.goBack} />
          <AtividadesSection controller={controller} />
        </ContentShell>
      </ScrollView>
      <BottomBar />
    </SafeAreaView>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: brand.white },
    scroll: { paddingBottom: 32 },
    shell: { gap: 16 },
  });
}

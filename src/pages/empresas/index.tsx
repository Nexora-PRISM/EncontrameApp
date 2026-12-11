import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomBar } from '@/components/bottom-bar';
import { type BrandColors } from '@/constants/brand';
import { useEmpresasController } from '@/features/comercial/empresas.controller';
import { EmpresasFeedSection } from '@/features/comercial/sections/empresas-feed-section';
import { useBrand } from '@/lib/brand-theme';

/** "/empresas" — Encontra-me Empresas: publicidade de empresas verificadas (atualização futura, desligada em produção). */
export default function EmpresasPage() {
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const controller = useEmpresasController();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <EmpresasFeedSection controller={controller} />
      <BottomBar />
    </SafeAreaView>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: brand.white },
  });
}

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { Radius, type BrandColors } from '@/constants/brand';
import type { TripLinkController } from '@/features/trajeto/use-trip-link';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

/** Card "Link de acompanhamento" na tela do trajeto (só para quem compartilha). */
export function TrajetoLinkSection({ link }: { link: TripLinkController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);

  if (!link.visible) return null;

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <MaterialCommunityIcons name="link-variant" size={22} color={brand.blue} />
        <Text style={styles.title} accessibilityRole="header">
          {t('Link de acompanhamento')}
        </Text>
      </View>
      <Text style={styles.body}>
        {t('Quem recebe o link vê seu deslocamento no mapa até você chegar, sem precisar de conta. Mande só para quem você confia: quem tiver o link pode repassá-lo.')}
      </Text>
      <Text style={styles.status} accessibilityLiveRegion="polite">
        {link.status}
      </Text>
      {!link.webReady ? (
        <Text style={styles.muted}>{t('O endereço do app web não está configurado neste build, então não há link para mandar.')}</Text>
      ) : link.canSend ? (
        <>
          <BrandButton label={t('Enviar pelo WhatsApp')} variant="blue" trailingIcon="whatsapp" onPress={link.sendWhatsApp} />
          <BrandButton label={t('Escolher no celular')} variant="outline" onPress={link.shareOther} />
          <Text style={styles.muted}>{t('O app abre o WhatsApp com a mensagem pronta. Ela só chega quando você tocar em enviar.')}</Text>
        </>
      ) : (
        <>
          {link.active ? (
            <Text style={styles.muted}>{t('Este link foi criado em outro aparelho. Para enviar daqui, gere um link novo.')}</Text>
          ) : null}
          <BrandButton
            label={link.active ? t('Gerar link novo') : t('Gerar link de acompanhamento')}
            variant="blue"
            trailingIcon="link-variant-plus"
            loading={link.busy}
            onPress={link.create}
          />
        </>
      )}
      {link.active ? (
        <BrandButton label={t('Desativar link')} variant="outline" trailingIcon="link-variant-off" onPress={link.revoke} />
      ) : null}
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    card: {
      gap: 10,
      padding: 16,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: 1,
      borderColor: brand.divider,
    },
    top: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    title: { fontSize: 17, fontWeight: '700', color: brand.textDark },
    body: { fontSize: 14, lineHeight: 20, color: brand.textDark },
    status: { fontSize: 14, lineHeight: 20, fontWeight: '600', color: brand.textDark },
    muted: { fontSize: 13, lineHeight: 18, color: brand.textMuted },
  });
}

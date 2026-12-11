import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandButton } from '@/components/brand-button';
import { type BrandColors } from '@/constants/brand';
import { CompanyAvatar, DemoBadge, MediaFrame } from '@/features/comercial/sections/comercial-ui';
import { AD_CTA_LABEL, SPONSORED_LABEL } from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import type { SponsoredAd } from '@/services/comercial/comercial.types';

const ITEM_MS = 5000;

type Props = {
  ad: SponsoredAd | null;
  onNext: () => void;
  onPrevious: () => void;
  onClose: () => void;
  onCta: (ad: SponsoredAd) => void;
  onReport: (ad: SponsoredAd) => void;
};

/**
 * Story patrocinado em tela cheia: cada imagem fica 5 s; tocar à direita avança, à esquerda volta.
 * Segurar pausa. "Fechar" sempre visível. Sem som automático.
 */
export function StoryViewer({ ad, onNext, onPrevious, onClose, onCta, onReport }: Props) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const [item, setItem] = useState({ adId: '', index: 0 });
  const [paused, setPaused] = useState(false);
  // O índice vale só para o story aberto: trocou de story, começa da primeira imagem.
  const index = ad && item.adId === ad.id ? item.index : 0;
  const total = ad?.media.length ?? 0;

  useEffect(() => {
    if (!ad || paused) return undefined;
    const timer = setTimeout(() => {
      if (index + 1 < total) setItem({ adId: ad.id, index: index + 1 });
      else onNext();
    }, ITEM_MS);
    return () => clearTimeout(timer);
  }, [ad, index, total, paused, onNext]);

  if (!ad) return null;
  const media = ad.media[index];

  const forward = () => (index + 1 < total ? setItem({ adId: ad.id, index: index + 1 }) : onNext());
  const back = () => (index > 0 ? setItem({ adId: ad.id, index: index - 1 }) : onPrevious());

  return (
    <Modal visible animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <SafeAreaView style={styles.screen}>
        <View style={styles.bars}>
          {ad.media.map((m, i) => (
            <View key={`${ad.id}-bar-${i}`} style={[styles.bar, i <= index && styles.barDone]} />
          ))}
        </View>
        <View style={styles.header}>
          <CompanyAvatar company={ad.company} size={34} />
          <View style={styles.headerText}>
            <Text style={styles.name} numberOfLines={1}>
              {ad.company.tradeName}
            </Text>
            <Text style={styles.sponsored}>{t(SPONSORED_LABEL)}</Text>
          </View>
          {ad.demo ? <DemoBadge /> : null}
          <Pressable onPress={() => onReport(ad)} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('Denunciar anúncio')}>
            <MaterialCommunityIcons name="flag-outline" size={24} color={brand.onPrimary} />
          </Pressable>
          <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('Fechar')}>
            <MaterialCommunityIcons name="close" size={28} color={brand.onPrimary} />
          </Pressable>
        </View>

        <View style={styles.stage}>
          <View style={styles.frame}>{media ? <MediaFrame item={media} aspect={9 / 16} /> : null}</View>
          <Pressable
            style={[styles.zone, styles.zoneLeft]}
            onPress={back}
            onLongPress={() => setPaused(true)}
            onPressOut={() => setPaused(false)}
            accessibilityRole="button"
            accessibilityLabel={t('Voltar')}
          />
          <Pressable
            style={[styles.zone, styles.zoneRight]}
            onPress={forward}
            onLongPress={() => setPaused(true)}
            onPressOut={() => setPaused(false)}
            accessibilityRole="button"
            accessibilityLabel={t('Avançar')}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.title}>{ad.title}</Text>
          <Text style={styles.text}>{ad.text}</Text>
          <BrandButton label={t(AD_CTA_LABEL[ad.cta])} variant="orange" onPress={() => onCta(ad)} />
        </View>
      </SafeAreaView>
    </Modal>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: brand.navyDeep, paddingHorizontal: 12, gap: 10 },
    bars: { flexDirection: 'row', gap: 4, paddingTop: 8 },
    bar: { flex: 1, height: 3, borderRadius: 2, backgroundColor: brand.photoScrim },
    barDone: { backgroundColor: brand.onPrimary },
    header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    headerText: { flex: 1 },
    name: { fontSize: 15, fontWeight: '700', color: brand.onPrimary },
    sponsored: { fontSize: 12, color: brand.cream },
    stage: { flex: 1, justifyContent: 'center' },
    frame: { height: '100%', maxWidth: '100%', aspectRatio: 9 / 16, alignSelf: 'center', justifyContent: 'center' },
    zone: { position: 'absolute', top: 0, bottom: 0, width: '50%' },
    zoneLeft: { left: 0 },
    zoneRight: { right: 0 },
    footer: { gap: 8, paddingBottom: 12 },
    title: { fontSize: 18, fontWeight: '800', color: brand.onPrimary },
    text: { fontSize: 15, lineHeight: 21, color: brand.cream },
  });
}

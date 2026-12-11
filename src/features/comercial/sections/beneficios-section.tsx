import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { type BrandColors } from '@/constants/brand';
import type { BenefitActions, BeneficiosController } from '@/features/comercial/beneficios.controller';
import {
  ChoiceChips,
  CommercialOff,
  CompanyAvatar,
  DemoBadge,
  DemoNotice,
  LoadState,
  makeCommercialStyles,
  StatusPill,
} from '@/features/comercial/sections/comercial-ui';
import { ReportSheet, Sheet } from '@/features/comercial/sections/sheets';
import { BENEFIT_KIND_LABEL, BENEFIT_STATUS_LABEL } from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import type { BenefitItem } from '@/services/comercial/comercial.types';

/** Cartão de um benefício (lista, página da empresa e "Salvos"). */
export function BenefitCard({
  benefit,
  formatDate,
  onSave,
  onTerms,
  onCompany,
}: {
  benefit: BenefitItem;
  formatDate: (iso: string) => string;
  onSave: (benefit: BenefitItem) => void;
  onTerms: (benefit: BenefitItem) => void;
  onCompany?: (benefit: BenefitItem) => void;
}) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const left = benefit.quantity == null ? null : Math.max(0, benefit.quantity - benefit.used);
  return (
    <View style={shared.card}>
      <View style={shared.row}>
        <Pressable onPress={() => onCompany?.(benefit)} disabled={!onCompany} style={styles.company} accessibilityRole={onCompany ? 'button' : undefined}>
          <CompanyAvatar company={benefit.company} size={32} />
          <Text style={styles.companyName} numberOfLines={1}>
            {benefit.company.tradeName}
          </Text>
        </Pressable>
      </View>
      <View style={shared.wrap}>
        <StatusPill label={t(BENEFIT_KIND_LABEL[benefit.kind])} tone="neutral" />
        <StatusPill label={t(BENEFIT_STATUS_LABEL[benefit.status])} tone={benefit.status === 'ativo' ? 'ok' : 'stop'} />
        {benefit.demo ? <DemoBadge /> : null}
      </View>
      <Text style={shared.title}>{benefit.title}</Text>
      <Text style={shared.small}>
        {t('Válido de {start} até {end}', { start: formatDate(benefit.startsAt), end: formatDate(benefit.endsAt) })}
        {left != null ? ` · ${t('{count} restantes', { count: left })}` : ''}
      </Text>
      <View style={shared.row}>
        <BrandButton label={t('Ver regras')} variant="outline" onPress={() => onTerms(benefit)} containerStyle={styles.flex} />
        <Pressable
          onPress={() => onSave(benefit)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={benefit.saved ? t('Remover dos salvos') : t('Salvar benefício')}
          style={styles.save}
        >
          <MaterialCommunityIcons name={benefit.saved ? 'bookmark' : 'bookmark-outline'} size={26} color={brand.textDark} />
        </Pressable>
      </View>
    </View>
  );
}

/** Regras do benefício e denúncia (oferta falsa, vencida, golpe). */
export function BenefitTermsSheet({ actions, formatDate }: { actions: BenefitActions; formatDate: (iso: string) => string }) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  const benefit = actions.open;
  return (
    <>
      <Sheet visible={benefit != null} title={benefit?.title ?? ''} onClose={actions.closeTerms}>
        {benefit ? (
          <>
            <Text style={shared.body}>{benefit.terms}</Text>
            <Text style={shared.small}>
              {t('Válido de {start} até {end}', { start: formatDate(benefit.startsAt), end: formatDate(benefit.endsAt) })}
            </Text>
            {benefit.discountPercent != null ? <Text style={shared.body}>{t('{percent}% de desconto', { percent: benefit.discountPercent })}</Text> : null}
            <Text style={shared.small}>
              {t('Quem oferece e cumpre o benefício é a empresa. O Encontra-me confere o cadastro da empresa, mas não vende nada.')}
            </Text>
            <BrandButton label={t('Denunciar este benefício')} variant="outline" onPress={() => actions.reportBenefit(benefit)} />
          </>
        ) : null}
      </Sheet>
      <ReportSheet report={actions.report} />
    </>
  );
}

type Props = { controller: BeneficiosController };

export function BeneficiosSection({ controller: c }: Props) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  if (!c.enabled) return <CommercialOff />;
  return (
    <View style={shared.gap}>
      <Text style={shared.muted}>
        {t('Cupons e vantagens de empresas verificadas. É opcional: nenhum recurso de segurança do app depende disto.')}
      </Text>
      {c.demo ? <DemoNotice text={t('Benefícios fictícios: não valem em nenhuma loja real.')} /> : null}
      <ChoiceChips
        label={t('Filtrar por tipo')}
        options={c.kindOptions.map((kind) => ({ value: kind, label: t(BENEFIT_KIND_LABEL[kind]) }))}
        selected={c.kinds}
        onToggle={c.toggleKind}
        inline
      />
      <LoadState
        loading={c.loading}
        error={c.error}
        empty={c.empty}
        errorText={t('Não foi possível carregar os benefícios.')}
        emptyText={t('Nenhum benefício disponível agora.')}
        onRetry={c.retry}
      >
        {c.items.map((benefit) => (
          <BenefitCard
            key={benefit.id}
            benefit={benefit}
            formatDate={c.formatDate}
            onSave={c.toggleSave}
            onTerms={c.showTerms}
            onCompany={c.openCompany}
          />
        ))}
      </LoadState>
      <Text style={shared.small}>{t('Benefícios vencidos, esgotados ou denunciados como golpe saem da lista automaticamente.')}</Text>
      <BenefitTermsSheet actions={c} formatDate={c.formatDate} />
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    company: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
    companyName: { flexShrink: 1, fontSize: 14, fontWeight: '700', color: brand.textDark },
    flex: { flex: 1 },
    save: { padding: 6 },
  });
}

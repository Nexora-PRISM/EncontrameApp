import { type ComponentProps, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { BrandField } from '@/components/brand-field';
import { SettingsGroup, SettingsRow, SettingsSegmented } from '@/components/settings-list';
import { type BrandColors, Radius } from '@/constants/brand';
import type { PainelController, PainelTab } from '@/features/comercial/painel.controller';
import { ChoiceChips, CommercialOff, CompanyAvatar, DemoNotice, LoadState, makeCommercialStyles, StatusPill } from '@/features/comercial/sections/comercial-ui';
import { PLAN_FEATURES } from '@/lib/comercial/assinaturas';
import type { CampaignStatus } from '@/lib/comercial/campanhas';
import { COMPANY_DOCUMENTS, type CompanyStatus } from '@/lib/comercial/empresas';
import { formatBRL } from '@/lib/comercial/financeiro';
import {
  AD_FORMAT_LABEL,
  BUSINESS_PLAN_LABEL,
  CAMPAIGN_OBJECTIVE_LABEL,
  CAMPAIGN_STATUS_LABEL,
  COMMERCIAL_ROLE_LABEL,
  COMPANY_CATEGORY_LABEL,
  COMPANY_DOCUMENT_LABEL,
  COMPANY_FIELD_ERROR_LABEL,
  COMPANY_STATUS_LABEL,
  PLAN_FEATURE_LABEL,
} from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import { msg } from '@/lib/i18n-msg';

type Props = { controller: PainelController };
type Tone = 'ok' | 'wait' | 'stop' | 'neutral';

const COMPANY_TONE: Record<CompanyStatus, Tone> = {
  incompleto: 'neutral',
  aguardando_verificacao: 'wait',
  verificado: 'ok',
  pendente_correcao: 'wait',
  reprovado: 'stop',
  suspenso: 'stop',
};

const CAMPAIGN_TONE: Record<CampaignStatus, Tone> = {
  rascunho: 'neutral',
  em_analise: 'wait',
  alteracoes_solicitadas: 'wait',
  aprovada: 'wait',
  reprovada: 'stop',
  agendada: 'wait',
  ativa: 'ok',
  pausada: 'neutral',
  suspensa: 'stop',
  encerrada: 'neutral',
};

const NEXT_STEP: Record<CompanyStatus, string> = {
  incompleto: msg('Complete o cadastro e envie para verificação.'),
  aguardando_verificacao: msg('A equipe está conferindo o cadastro. Você recebe a resposta aqui.'),
  verificado: msg('Empresa verificada. Você já pode criar campanhas.'),
  pendente_correcao: msg('A equipe pediu correções. Ajuste e envie de novo.'),
  reprovado: msg('O cadastro foi reprovado. Veja o motivo e fale com o suporte se precisar.'),
  suspenso: msg('A empresa está suspensa e nada dela aparece no app. Fale com o suporte.'),
};

const ACTION_LABEL = {
  enviar: msg('Enviar para análise'),
  pausar: msg('Pausar'),
  retomar: msg('Retomar'),
  encerrar: msg('Encerrar'),
} as const;

const TABS: { value: PainelTab; label: string }[] = [
  { value: 'resumo', label: msg('Resumo') },
  { value: 'empresa', label: msg('Empresa') },
  { value: 'campanhas', label: msg('Campanhas') },
  { value: 'plano', label: msg('Plano') },
];

export function PainelSection({ controller: c }: Props) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  const styles = useMemo(() => makeStyles(brand), [brand]);
  if (!c.enabled) return <CommercialOff />;

  return (
    <LoadState loading={c.loading} error={c.error} empty={false} errorText={t('Não foi possível carregar o portal.')} emptyText="" onRetry={c.retry}>
      <View style={shared.gap}>
        {c.demo ? <DemoNotice text={t('Portal de demonstração: nada é enviado, cobrado ou publicado de verdade.')} /> : null}
        {c.company ? (
          <SettingsSegmented label={t('Seções do portal')} options={TABS.map((tab) => ({ value: tab.value, label: t(tab.label) }))} value={c.tab} onChange={c.setTab} />
        ) : (
          <Text style={shared.muted}>{t('Cadastre sua empresa para anunciar no Encontra-me. A equipe confere cada cadastro antes de qualquer publicação.')}</Text>
        )}

        {c.company && c.tab === 'resumo' ? (
          <>
            <View style={shared.card}>
              <View style={shared.row}>
                <CompanyAvatar
                  company={{ id: c.company.id, tradeName: c.form.tradeName, category: 'servicos', verified: false, city: '', initials: c.form.tradeName.slice(0, 2).toUpperCase(), logoUri: c.form.logoUri, demo: c.company.demo }}
                  size={48}
                />
                <View style={styles.flex}>
                  <Text style={shared.title}>{c.form.tradeName}</Text>
                  <Text style={shared.small}>{t(COMMERCIAL_ROLE_LABEL[c.company.role])}</Text>
                </View>
              </View>
              <StatusPill label={t(COMPANY_STATUS_LABEL[c.company.status])} tone={COMPANY_TONE[c.company.status]} />
              {c.company.statusReason ? <Text style={shared.body}>{t('Motivo: {reason}', { reason: t(c.company.statusReason) })}</Text> : null}
              <Text style={shared.body}>{t(NEXT_STEP[c.company.status])}</Text>
            </View>
            <View style={styles.metrics}>
              <Metric label={t('Campanhas ativas')} value={c.campaigns.filter((x) => x.status === 'ativa').length} styles={styles} />
              <Metric label={t('Em análise')} value={c.campaigns.filter((x) => x.status === 'em_analise').length} styles={styles} />
              <Metric label={t('Plano')} value={t(BUSINESS_PLAN_LABEL[c.company.plan])} styles={styles} />
            </View>
            <SettingsGroup title={t('Ajuda')}>
              <SettingsRow icon="email-outline" label={t('Falar com o suporte')} description={t('Abre o seu app de e-mail com a mensagem pronta.')} onPress={() => void c.contactSupport()} />
            </SettingsGroup>
          </>
        ) : null}

        {!c.company || c.tab === 'empresa' ? <CompanyForm c={c} shared={shared} styles={styles} /> : null}
        {c.company && c.tab === 'campanhas' ? <Campaigns c={c} shared={shared} styles={styles} /> : null}
        {c.company && c.tab === 'plano' ? <Plan c={c} shared={shared} /> : null}
      </View>
    </LoadState>
  );
}

type Shared = ReturnType<typeof makeCommercialStyles>;
type Styles = ReturnType<typeof makeStyles>;

function Metric({ label, value, styles }: { label: string; value: string | number; styles: Styles }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

function CompanyForm({ c, shared, styles }: { c: PainelController; shared: Shared; styles: Styles }) {
  const t = useT();
  const error = (field: keyof PainelController['form']) => {
    const code = c.errors[field];
    return code ? t(COMPANY_FIELD_ERROR_LABEL[code]) : undefined;
  };
  const field = (key: 'tradeName' | 'legalName' | 'cnpj' | 'responsibleName' | 'email' | 'phone' | 'address' | 'site', label: string, extra: Partial<ComponentProps<typeof BrandField>> = {}) => (
    <BrandField
      label={label}
      value={c.form[key]}
      onChangeText={(value) => c.setField(key, value)}
      error={error(key)}
      editable={c.editable}
      {...extra}
    />
  );
  return (
    <View style={shared.gap}>
      {!c.editable ? <Text style={shared.muted}>{t('O cadastro está em análise ou suspenso e não pode ser editado agora.')}</Text> : null}
      <View style={shared.card}>
        <Text style={shared.sectionTitle}>{t('Dados da empresa')}</Text>
        {field('tradeName', t('Nome fantasia'), { required: true, maxLength: 80 })}
        {field('legalName', t('Razão social'), { required: true })}
        {field('cnpj', t('CNPJ'), { required: true, keyboardType: 'number-pad', maxLength: 18 })}
        {field('address', t('Endereço'), { required: true })}
        {field('site', t('Site (opcional, https://)'), { autoCapitalize: 'none', keyboardType: 'url' })}
        <Text style={shared.sectionTitle}>{t('Categoria')}</Text>
        <ChoiceChips
          label={t('Categoria')}
          options={c.categories.map((value) => ({ value, label: t(COMPANY_CATEGORY_LABEL[value]) }))}
          selected={c.form.category ? [c.form.category] : []}
          onToggle={(value) => c.editable && c.setField('category', value)}
        />
        {error('category') ? <Text style={shared.error}>{error('category')}</Text> : null}
        <BrandField
          label={t('Descrição')}
          value={c.form.description}
          onChangeText={(value) => c.setField('description', value)}
          error={error('description')}
          multiline
          maxLength={600}
          editable={c.editable}
          required
        />
      </View>

      <View style={shared.card}>
        <Text style={shared.sectionTitle}>{t('Responsável e contato')}</Text>
        {field('responsibleName', t('Nome do responsável'), { required: true })}
        {field('email', t('E-mail da empresa'), { required: true, keyboardType: 'email-address', autoCapitalize: 'none' })}
        {c.freeEmail ? <Text style={shared.small}>{t(COMPANY_FIELD_ERROR_LABEL.free_email)}</Text> : null}
        {field('phone', t('Telefone com DDD'), { required: true, keyboardType: 'phone-pad' })}
      </View>

      <View style={shared.card}>
        <Text style={shared.sectionTitle}>{t('Logotipo')}</Text>
        <View style={shared.row}>
          <CompanyAvatar
            company={{ id: 'novo', tradeName: c.form.tradeName, category: 'servicos', verified: false, city: '', initials: c.form.tradeName.slice(0, 2).toUpperCase() || '?', logoUri: c.form.logoUri, demo: false }}
            size={56}
          />
          <BrandButton label={c.form.logoUri ? t('Trocar logotipo') : t('Enviar logotipo')} variant="outline" onPress={c.pickLogo} disabled={!c.editable} containerStyle={styles.flex} />
        </View>
        <Text style={shared.small}>{t('PNG, JPG ou WebP, até 300 KB. Use só a marca da sua própria empresa.')}</Text>
      </View>

      <SettingsGroup title={t('Documentos de verificação')} footer={t('O envio de documentos depende da API do portal e ainda não está disponível.')}>
        {COMPANY_DOCUMENTS.map((kind) => (
          <SettingsRow key={kind} icon="file-document-outline" label={t(COMPANY_DOCUMENT_LABEL[kind])} unavailable />
        ))}
      </SettingsGroup>

      <BrandButton label={t('Salvar cadastro')} onPress={() => void c.save()} loading={c.saving} disabled={!c.editable} />
      {c.canSubmit ? (
        <BrandButton label={t('Enviar para verificação')} variant="blue" onPress={() => void c.submit()} loading={c.submitting} />
      ) : null}
      <Text style={shared.small}>{t('O CNPJ é conferido pela equipe. Nada aparece para as pessoas antes da verificação.')}</Text>
    </View>
  );
}

function Campaigns({ c, shared, styles }: { c: PainelController; shared: Shared; styles: Styles }) {
  const t = useT();
  return (
    <View style={shared.gap}>
      {c.canCreate ? (
        <BrandButton label={t('Nova campanha')} trailingIcon="plus" onPress={c.newCampaign} />
      ) : (
        <Text style={shared.muted}>{t('Campanhas ficam disponíveis depois que a empresa é verificada.')}</Text>
      )}
      <LoadState
        loading={c.campaignsLoading}
        error={c.campaignsError}
        empty={c.campaigns.length === 0}
        errorText={t('Não foi possível carregar as campanhas.')}
        emptyText={t('Nenhuma campanha ainda.')}
        onRetry={c.retry}
      >
        {c.campaigns.map((campaign) => (
          <View key={campaign.id} style={shared.card}>
            <View style={shared.row}>
              <Text style={[shared.title, styles.flex]}>{campaign.ad.title}</Text>
              <StatusPill label={t(CAMPAIGN_STATUS_LABEL[campaign.status])} tone={CAMPAIGN_TONE[campaign.status]} />
            </View>
            <Text style={shared.small}>
              {t(AD_FORMAT_LABEL[campaign.ad.format])} · {t(CAMPAIGN_OBJECTIVE_LABEL[campaign.objective])}
            </Text>
            <Text style={shared.small}>
              {t('De {start} até {end}', { start: c.formatDate(campaign.schedule.startsAt), end: c.formatDate(campaign.schedule.endsAt) })} ·{' '}
              {t('Orçamento {value}', { value: formatBRL(campaign.schedule.budgetCents) })}
            </Text>
            {campaign.statusReason ? <Text style={shared.body}>{t('Motivo: {reason}', { reason: t(campaign.statusReason) })}</Text> : null}
            <View style={shared.wrap}>
              {c.actionsFor(campaign).map((action) => (
                <BrandButton key={action} label={t(ACTION_LABEL[action])} variant="outline" onPress={() => void c.runAction(campaign, action)} disabled={c.busy} />
              ))}
              <BrandButton
                label={c.statsFor === campaign.id ? t('Ocultar resultados') : t('Ver resultados')}
                variant="outline"
                onPress={() => c.toggleStats(campaign)}
              />
            </View>
            {c.statsFor === campaign.id ? <Stats c={c} shared={shared} styles={styles} /> : null}
          </View>
        ))}
      </LoadState>
    </View>
  );
}

function Stats({ c, shared, styles }: { c: PainelController; shared: Shared; styles: Styles }) {
  const t = useT();
  if (c.statsLoading) return <Text style={shared.small}>{t('Carregando…')}</Text>;
  if (c.statsError || !c.stats) return <Text style={shared.error}>{t('Não foi possível carregar os resultados.')}</Text>;
  const s = c.stats;
  const rows: [string, number][] = [
    [t('Impressões'), s.impressions],
    [t('Alcance'), s.reach],
    [t('Cliques'), s.clicks],
    [t('Interações'), s.interactions],
    [t('Salvamentos'), s.saves],
    [t('Compartilhamentos'), s.shares],
    [t('Visitas ao perfil'), s.profileVisits],
    [t('Acessos ao site'), s.siteVisits],
    [t('Conversas'), s.conversations],
  ];
  return (
    <View style={styles.stats}>
      {s.demo ? <Text style={shared.small}>{t('Demonstração: números calculados só com as interações feitas neste aparelho.')}</Text> : null}
      <View style={styles.metrics}>
        {rows.map(([label, value]) => (
          <Metric key={label} label={label} value={value} styles={styles} />
        ))}
      </View>
      <Text style={shared.small}>{t('{count} eventos descartados (repetidos, rápidos demais ou automáticos).', { count: s.invalidDiscarded })}</Text>
      {s.regions.map((region) => (
        <Text key={region.region} style={shared.small}>
          {region.region}: {region.reach === 'menos_de_10' ? t('menos de 10 pessoas') : region.reach}
        </Text>
      ))}
      <Text style={shared.small}>{t('Você vê só números somados. Nunca nomes, contatos ou localização de quem viu.')}</Text>
    </View>
  );
}

function Plan({ c, shared }: { c: PainelController; shared: Shared }) {
  const t = useT();
  const brand = useBrand();
  if (!c.company) return null;
  const config = c.company.planConfig;
  return (
    <View style={shared.gap}>
      <View style={shared.card}>
        <Text style={shared.title}>{t('Plano {name}', { name: t(BUSINESS_PLAN_LABEL[config.plan]) })}</Text>
        <Text style={shared.body}>
          {config.monthlyPriceCents == null ? t('Preço a definir pela Nexora Prism.') : t('{value} por mês', { value: formatBRL(config.monthlyPriceCents) })}
        </Text>
        {PLAN_FEATURES.map((feature) => (
          <Text key={feature} style={[shared.body, !config.features.includes(feature) && { color: brand.textMuted }]}>
            {config.features.includes(feature) ? '✓' : '—'} {t(PLAN_FEATURE_LABEL[feature])}
          </Text>
        ))}
        <Text style={shared.small}>
          {t('Até {campaigns} campanhas ativas, {units} unidades e {team} pessoas na equipe.', {
            campaigns: config.limits.activeCampaigns,
            units: config.limits.units,
            team: config.limits.teamMembers,
          })}
        </Text>
      </View>
      <SettingsGroup title={t('Pagamentos')} footer={t('Nenhum meio de pagamento está ligado. Nada é cobrado nesta versão.')}>
        <SettingsRow icon="card-account-details-outline" label={t('Assinatura do plano')} unavailable />
        <SettingsRow icon="receipt" label={t('Faturas')} unavailable />
        <SettingsRow icon="cash-multiple" label={t('Pix, cartão e boleto')} unavailable />
      </SettingsGroup>
      <SettingsGroup title={t('Equipe da empresa')}>
        <SettingsRow icon="account-multiple-outline" label={t('Convidar pessoas da empresa')} unavailable />
      </SettingsGroup>
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    flex: { flex: 1 },
    metrics: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    metric: {
      flexGrow: 1,
      minWidth: 96,
      borderRadius: Radius.md,
      backgroundColor: brand.white,
      paddingVertical: 10,
      paddingHorizontal: 12,
      gap: 2,
    },
    metricValue: { fontSize: 20, fontWeight: '800', color: brand.textDark },
    metricLabel: { fontSize: 12, color: brand.textMuted },
    stats: { gap: 8, marginTop: 4 },
  });
}

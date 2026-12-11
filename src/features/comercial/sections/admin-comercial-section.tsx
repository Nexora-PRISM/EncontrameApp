import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { BrandField } from '@/components/brand-field';
import { SettingsGroup, SettingsRow } from '@/components/settings-list';
import { type BrandColors } from '@/constants/brand';
import type { AdminComercialController, AdminTab } from '@/features/comercial/admin-comercial.controller';
import { ChoiceChips, CommercialOff, DemoBadge, LoadState, makeCommercialStyles, StatusPill } from '@/features/comercial/sections/comercial-ui';
import { JustificationField } from '@/features/equipe/sections/justification-field';
import { formatBRL } from '@/lib/comercial/financeiro';
import {
  AD_DRAFT_ISSUE_LABEL,
  BENEFIT_KIND_LABEL,
  AD_FORMAT_LABEL,
  BUSINESS_PLAN_LABEL,
  CAMPAIGN_STATUS_LABEL,
  COMMERCIAL_ROLE_LABEL,
  COMPANY_STATUS_LABEL,
  COUNTERPART_LABEL,
  PARTNER_MODALITY_LABEL,
  PARTNER_STATUS_LABEL,
  PLAN_FEATURE_LABEL,
  REPORT_REASON_LABEL,
} from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import { msg } from '@/lib/i18n-msg';

const TAB_LABEL: Record<AdminTab, string> = {
  empresas: msg('Empresas'),
  campanhas: msg('Campanhas'),
  beneficios: msg('Benefícios'),
  denuncias: msg('Denúncias'),
  planos: msg('Planos'),
  parceiros: msg('Parceiros'),
  financeiro: msg('Financeiro'),
  historico: msg('Histórico'),
};

const DECISION_LABEL: Record<string, string> = {
  aprovar: msg('Aprovar'),
  pedir_correcao: msg('Pedir correção'),
  pedir_alteracoes: msg('Pedir alterações'),
  reprovar: msg('Reprovar'),
  suspender: msg('Suspender'),
  reativar: msg('Reativar'),
};

const REPORT_TARGET_LABEL = { anuncio: msg('Anúncio'), beneficio: msg('Benefício'), empresa: msg('Empresa') } as const;

type Props = { controller: AdminComercialController };

export function AdminComercialSection({ controller: c }: Props) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  const styles = useMemo(() => makeStyles(brand), [brand]);
  if (!c.enabled) return <CommercialOff />;
  const q = c.queries;

  return (
    <View style={shared.gap}>
      <View style={shared.card}>
        <View style={shared.row}>
          <Text style={[shared.title, styles.flex]}>{t('Ativação comercial')}</Text>
          {c.activation ? <StatusPill label={c.activation.active ? t('Ligada') : t('Desligada')} tone={c.activation.active ? 'ok' : 'neutral'} /> : null}
        </View>
        <Text style={shared.small}>
          {t('Desligada, nada comercial aparece para as pessoas, mesmo aprovado. Seu papel: {role}.', {
            role: c.role ? t(COMMERCIAL_ROLE_LABEL[c.role]) : '—',
          })}
        </Text>
        {c.canToggleActivation && c.activation ? (
          <BrandButton
            label={c.activation.active ? t('Desligar área comercial') : t('Ligar área comercial')}
            variant="outline"
            onPress={() => void c.toggleActivation()}
            disabled={c.busy}
          />
        ) : null}
      </View>

      <JustificationField justification={c.justification} />

      <ChoiceChips label={t('Seções do painel')} options={c.tabs.map((tab) => ({ value: tab, label: t(TAB_LABEL[tab]) }))} selected={[c.tab]} onToggle={c.setTab} inline />

      {c.tab === 'empresas' ? (
        <LoadState loading={q.companies.isLoading} error={q.companies.isError} empty={(q.companies.data ?? []).length === 0} errorText={t('Não foi possível carregar.')} emptyText={t('Nenhuma empresa para analisar.')} onRetry={() => void q.companies.refetch()}>
          {(q.companies.data ?? []).map((company) => (
            <View key={company.id} style={shared.card}>
              <View style={shared.row}>
                <Text style={[shared.title, styles.flex]}>{company.tradeName}</Text>
              </View>
              <StatusPill label={t(COMPANY_STATUS_LABEL[company.status])} tone={company.status === 'verificado' ? 'ok' : company.status === 'aguardando_verificacao' ? 'wait' : 'neutral'} />
              <Text style={shared.small}>
                {t('CNPJ: {cnpj}', { cnpj: company.cnpj || '—' })} · {t('Responsável: {name}', { name: company.responsibleName })}
              </Text>
              <Text style={shared.small}>{t('Enviado em {date}', { date: c.formatDate(company.submittedAt) })}</Text>
              {company.freeEmail ? <Text style={shared.small}>{t('E-mail gratuito: confira com mais cuidado.')}</Text> : null}
              <View style={shared.wrap}>
                {c.companyActions(company).map((action) => (
                  <BrandButton key={action} label={t(DECISION_LABEL[action] ?? action)} variant="outline" onPress={() => void c.decideCompany(company, action)} disabled={c.busy} />
                ))}
              </View>
            </View>
          ))}
        </LoadState>
      ) : null}

      {c.tab === 'campanhas' ? (
        <LoadState loading={q.campaigns.isLoading} error={q.campaigns.isError} empty={(q.campaigns.data ?? []).length === 0} errorText={t('Não foi possível carregar.')} emptyText={t('Nenhuma campanha enviada.')} onRetry={() => void q.campaigns.refetch()}>
          {(q.campaigns.data ?? []).map((campaign) => (
            <View key={campaign.id} style={shared.card}>
              <View style={shared.row}>
                <Text style={[shared.title, styles.flex]}>{campaign.title}</Text>
                <StatusPill label={t(CAMPAIGN_STATUS_LABEL[campaign.status])} tone={campaign.status === 'ativa' ? 'ok' : campaign.status === 'em_analise' ? 'wait' : 'neutral'} />
              </View>
              <Text style={shared.small}>
                {campaign.companyName} · {t(AD_FORMAT_LABEL[campaign.format])}
              </Text>
              <Text style={shared.body}>{campaign.text}</Text>
              {campaign.contentIssues.map((issue) => (
                <Text key={issue} style={shared.error}>
                  • {t(AD_DRAFT_ISSUE_LABEL[issue])}
                </Text>
              ))}
              <View style={shared.wrap}>
                {c.campaignActions(campaign).map((action) => (
                  <BrandButton key={action} label={t(DECISION_LABEL[action] ?? action)} variant="outline" onPress={() => void c.decideCampaign(campaign, action)} disabled={c.busy} />
                ))}
              </View>
            </View>
          ))}
        </LoadState>
      ) : null}

      {c.tab === 'beneficios' ? (
        <LoadState loading={q.benefits.isLoading} error={q.benefits.isError} empty={(q.benefits.data ?? []).length === 0} errorText={t('Não foi possível carregar.')} emptyText={t('Nenhum benefício enviado pelas empresas.')} onRetry={() => void q.benefits.refetch()}>
          {(q.benefits.data ?? []).map((benefit) => (
            <View key={benefit.id} style={shared.card}>
              <View style={shared.row}>
                <Text style={[shared.title, styles.flex]}>{benefit.title}</Text>
                <StatusPill
                  label={benefit.review === 'em_analise' ? t('Em análise') : benefit.review === 'aprovado' ? t('Aprovado') : t('Reprovado')}
                  tone={benefit.review === 'em_analise' ? 'wait' : benefit.review === 'aprovado' ? 'ok' : 'stop'}
                />
              </View>
              <Text style={shared.small}>
                {benefit.companyName} · {t(BENEFIT_KIND_LABEL[benefit.kind])} · {c.formatDate(benefit.startsAt)}–{c.formatDate(benefit.endsAt)}
              </Text>
              <Text style={shared.body}>{benefit.terms}</Text>
              {benefit.review === 'em_analise' && c.canDecideBenefits ? (
                <View style={shared.wrap}>
                  <BrandButton label={t('Aprovar')} variant="outline" onPress={() => void c.decideBenefit(benefit, 'aprovar')} disabled={c.busy} />
                  <BrandButton label={t('Reprovar')} variant="outline" onPress={() => void c.decideBenefit(benefit, 'reprovar')} disabled={c.busy} />
                </View>
              ) : null}
            </View>
          ))}
        </LoadState>
      ) : null}

      {c.tab === 'denuncias' ? (
        <LoadState loading={q.reports.isLoading} error={q.reports.isError} empty={(q.reports.data ?? []).length === 0} errorText={t('Não foi possível carregar.')} emptyText={t('Nenhuma denúncia.')} onRetry={() => void q.reports.refetch()}>
          {(q.reports.data ?? []).map((report) => (
            <View key={report.id} style={shared.card}>
              <Text style={shared.title}>{report.targetTitle}</Text>
              <Text style={shared.small}>
                {t(REPORT_TARGET_LABEL[report.target])} · {t(REPORT_REASON_LABEL[report.reason])} · {c.formatDate(report.createdAt)}
              </Text>
              {report.details ? <Text style={shared.body}>{report.details}</Text> : null}
              {report.status === 'aberta' && c.canDecideReports ? (
                <View style={shared.wrap}>
                  <BrandButton label={t('Retirar do ar')} variant="outline" onPress={() => void c.decideReport(report, 'retirado')} disabled={c.busy} />
                  <BrandButton label={t('Manter')} variant="outline" onPress={() => void c.decideReport(report, 'mantido')} disabled={c.busy} />
                </View>
              ) : (
                <StatusPill label={report.status === 'retirado' ? t('Retirado') : report.status === 'mantido' ? t('Mantido') : t('Aberta')} tone="neutral" />
              )}
            </View>
          ))}
        </LoadState>
      ) : null}

      {c.tab === 'planos' ? (
        <LoadState loading={q.plans.isLoading} error={q.plans.isError} empty={!q.plans.data} errorText={t('Não foi possível carregar.')} emptyText="" onRetry={() => void q.plans.refetch()}>
          {q.plans.data
            ? c.plans.map((plan) => {
                const config = q.plans.data?.[plan];
                if (!config) return null;
                return (
                  <View key={plan} style={shared.card}>
                    <Text style={shared.title}>{t(BUSINESS_PLAN_LABEL[plan])}</Text>
                    <Text style={shared.small}>
                      {config.monthlyPriceCents == null ? t('Preço a definir.') : t('{value} por mês', { value: formatBRL(config.monthlyPriceCents) })} ·{' '}
                      {t('{count} campanhas ativas', { count: config.limits.activeCampaigns })}
                    </Text>
                    <Text style={shared.small}>{config.features.map((feature) => t(PLAN_FEATURE_LABEL[feature])).join(' · ')}</Text>
                    {c.canConfigurePlans ? (
                      <>
                        <View style={shared.row}>
                          <View style={styles.flex}>
                            <BrandField label={t('Preço mensal (R$)')} value={c.planDraft[plan]?.price ?? ''} onChangeText={(value) => c.setPlanPrice(plan, value)} keyboardType="decimal-pad" />
                          </View>
                          <View style={styles.flex}>
                            <BrandField label={t('Campanhas ativas')} value={c.planDraft[plan]?.campaigns ?? ''} onChangeText={(value) => c.setPlanCampaigns(plan, value)} keyboardType="number-pad" />
                          </View>
                        </View>
                        <BrandButton label={t('Salvar plano')} variant="outline" onPress={() => c.savePlan(config)} disabled={c.busy} />
                      </>
                    ) : null}
                  </View>
                );
              })
            : null}
          <Text style={shared.small}>{t('Nenhum preço é fixado no código. Recursos de segurança nunca entram em plano pago.')}</Text>
        </LoadState>
      ) : null}

      {c.tab === 'parceiros' ? (
        <LoadState loading={q.partners.isLoading} error={q.partners.isError} empty={(q.partners.data ?? []).length === 0} errorText={t('Não foi possível carregar.')} emptyText={t('Nenhuma parceria registrada.')} onRetry={() => void q.partners.refetch()}>
          {(q.partners.data ?? []).map((partner) => (
            <View key={partner.id} style={shared.card}>
              <View style={shared.row}>
                <Text style={[shared.title, styles.flex]}>{partner.name}</Text>
                {partner.demo ? <DemoBadge /> : null}
              </View>
              <Text style={shared.small}>
                {t(PARTNER_MODALITY_LABEL[partner.modality])} · {t(PARTNER_STATUS_LABEL[partner.status])}
              </Text>
              <Text style={shared.small}>
                {partner.contractSigned ? t('Contrato assinado') : t('Sem contrato')} · {partner.brandAuthorization ? t('Marca autorizada') : t('Marca não autorizada')}
              </Text>
              {partner.counterparts.length > 0 ? (
                <Text style={shared.small}>{partner.counterparts.map((item) => t(COUNTERPART_LABEL[item] ?? item)).join(' · ')}</Text>
              ) : null}
              <StatusPill label={c.partnerVisible(partner) ? t('Aparece na página pública') : t('Não aparece em público')} tone={c.partnerVisible(partner) ? 'ok' : 'neutral'} />
            </View>
          ))}
          <Text style={shared.small}>{t('Só aparece em público quem tem contrato assinado, marca autorizada e parceria ativa no período.')}</Text>
        </LoadState>
      ) : null}

      {c.tab === 'financeiro' ? (
        <SettingsGroup title={t('Financeiro')} footer={t('Nenhum meio de pagamento está ligado. Não há receita, cobrança nem repasse para mostrar.')}>
          <SettingsRow icon="cash-multiple" label={t('Receitas e cobranças')} unavailable />
          <SettingsRow icon="bank-transfer" label={t('Conciliação de pagamentos')} unavailable />
        </SettingsGroup>
      ) : null}

      {c.tab === 'historico' ? (
        <LoadState loading={q.audit.isLoading} error={q.audit.isError} empty={(q.audit.data ?? []).length === 0} errorText={t('Não foi possível carregar.')} emptyText={t('Nenhuma decisão registrada ainda.')} onRetry={() => void q.audit.refetch()}>
          {(q.audit.data ?? []).map((entry) => (
            <View key={entry.id} style={styles.audit}>
              <Text style={shared.body}>
                {entry.action} · {entry.target}
              </Text>
              <Text style={shared.small}>
                {c.formatDate(entry.at)} · {t(COMMERCIAL_ROLE_LABEL[entry.actorRole])}
                {entry.reason ? ` · ${entry.reason}` : ''}
              </Text>
            </View>
          ))}
        </LoadState>
      ) : null}
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    flex: { flex: 1 },
    audit: { gap: 2, paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: brand.divider },
  });
}

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { BrandField } from '@/components/brand-field';
import { type BrandColors, Radius } from '@/constants/brand';
import { ChoiceChips, LoadState, makeCommercialStyles, StatusPill } from '@/features/comercial/sections/comercial-ui';
import type { CompanyBenefits, CompanyTeam, DocumentUpload } from '@/features/comercial/use-portal-extras';
import type { BenefitIssue, BenefitReview } from '@/lib/comercial/beneficios';
import type { InviteIssue } from '@/lib/comercial/permissoes';
import { BENEFIT_KIND_LABEL, BENEFIT_STATUS_LABEL, COMMERCIAL_ROLE_LABEL, COMPANY_DOCUMENT_LABEL } from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import { msg } from '@/lib/i18n-msg';

const REVIEW_LABEL: Record<BenefitReview, string> = {
  em_analise: msg('Em análise'),
  aprovado: msg('Aprovado'),
  reprovado: msg('Reprovado'),
};

const BENEFIT_ISSUE_LABEL: Record<BenefitIssue, string> = {
  title_required: msg('Escreva o título do benefício.'),
  terms_required: msg('Escreva as regras (pelo menos 20 letras).'),
  dates_invalid: msg('Use datas válidas: o fim precisa ser depois do início.'),
  too_long: msg('O benefício pode durar até 180 dias.'),
  discount_invalid: msg('Desconto entre 1% e 100%.'),
  quantity_invalid: msg('A quantidade precisa ser um número inteiro.'),
};

const INVITE_ISSUE_LABEL: Record<InviteIssue, string> = {
  email_invalid: msg('Confira o e-mail.'),
  role_invalid: msg('Escolha o papel.'),
  duplicate: msg('Esta pessoa já está na equipe.'),
  limit_reached: msg('O plano da empresa chegou ao limite de pessoas na equipe.'),
};

/** Documentos de verificação: obrigatórios marcados; cada um com "Enviar" ou "Enviado". */
export function DocumentsCard({ documents: d }: { documents: DocumentUpload }) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <View style={shared.card}>
      <Text style={shared.sectionTitle}>{t('Documentos de verificação')}</Text>
      {d.all.map((kind) => {
        const sent = d.sent.includes(kind);
        return (
          <View key={kind} style={styles.docRow}>
            <MaterialCommunityIcons name={sent ? 'file-check-outline' : 'file-document-outline'} size={22} color={sent ? brand.statusEncontrado : brand.textMuted} />
            <View style={styles.flex}>
              <Text style={shared.body}>{t(COMPANY_DOCUMENT_LABEL[kind])}</Text>
              <Text style={shared.small}>{d.required.includes(kind) ? t('Obrigatório') : t('Opcional')}</Text>
            </View>
            {sent ? (
              <StatusPill label={t('Enviado')} tone="ok" />
            ) : (
              <BrandButton
                label={t('Enviar')}
                variant="outline"
                onPress={() => void d.send(kind)}
                loading={d.sending === kind}
                disabled={!d.canSend || d.sending != null}
              />
            )}
          </View>
        );
      })}
      <Text style={shared.small}>
        {d.canSend
          ? t('Foto ou imagem do documento, até 2 MB. Só a equipe da Nexora Prism vê.')
          : t('Salve o cadastro para enviar os documentos.')}
      </Text>
    </View>
  );
}

/** Aba "Benefícios" do portal: criar e acompanhar a análise. */
export function BenefitsTab({ benefits: b }: { benefits: CompanyBenefits }) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <View style={shared.gap}>
      {b.canCreate ? (
        <View style={shared.card}>
          <Text style={shared.title}>{t('Novo benefício')}</Text>
          <ChoiceChips
            label={t('Tipo de benefício')}
            options={b.kinds.map((value) => ({ value, label: t(BENEFIT_KIND_LABEL[value]) }))}
            selected={[b.kind]}
            onToggle={b.setKind}
            inline
          />
          <BrandField label={t('Título')} value={b.title} onChangeText={b.setTitle} required maxLength={80} />
          <BrandField label={t('Regras e como usar')} value={b.terms} onChangeText={b.setTerms} required multiline maxLength={1000} />
          <View style={shared.row}>
            <View style={styles.flex}>
              <BrandField label={t('Início (DD/MM/AAAA)')} value={b.startDate} onChangeText={b.setStartDate} keyboardType="number-pad" maxLength={10} />
            </View>
            <View style={styles.flex}>
              <BrandField label={t('Fim (DD/MM/AAAA)')} value={b.endDate} onChangeText={b.setEndDate} keyboardType="number-pad" maxLength={10} />
            </View>
          </View>
          <View style={shared.row}>
            {b.kind === 'desconto' ? (
              <View style={styles.flex}>
                <BrandField label={t('Desconto (%)')} value={b.discount} onChangeText={b.setDiscount} keyboardType="number-pad" required />
              </View>
            ) : null}
            <View style={styles.flex}>
              <BrandField label={t('Quantidade (opcional)')} value={b.quantity} onChangeText={b.setQuantity} keyboardType="number-pad" />
            </View>
          </View>
          {b.issues.map((issue) => (
            <Text key={issue} style={shared.error}>
              • {t(BENEFIT_ISSUE_LABEL[issue])}
            </Text>
          ))}
          <BrandButton label={t('Enviar para análise')} variant="blue" onPress={() => void b.create()} loading={b.creating} />
          <Text style={shared.small}>{t('Nada aparece para as pessoas antes da aprovação da equipe.')}</Text>
        </View>
      ) : (
        <Text style={shared.muted}>
          {b.reason === 'unverified' ? t('Benefícios ficam disponíveis depois que a empresa é verificada.') : t('O plano da empresa não inclui promoções e benefícios.')}
        </Text>
      )}

      <LoadState
        loading={b.loading}
        error={b.error}
        empty={b.items.length === 0}
        errorText={t('Não foi possível carregar os benefícios.')}
        emptyText={t('Nenhum benefício criado ainda.')}
        onRetry={b.retry}
      >
        {b.items.map((item) => (
          <View key={item.id} style={shared.card}>
            <View style={shared.wrap}>
              <StatusPill label={t(BENEFIT_KIND_LABEL[item.kind])} tone="neutral" />
              <StatusPill
                label={item.removed ? t('Retirado') : t(REVIEW_LABEL[item.review])}
                tone={item.removed ? 'neutral' : item.review === 'aprovado' ? 'ok' : item.review === 'em_analise' ? 'wait' : 'stop'}
              />
              {item.review === 'aprovado' && !item.removed ? <StatusPill label={t(BENEFIT_STATUS_LABEL[item.status])} tone="neutral" /> : null}
            </View>
            <Text style={shared.title}>{item.title}</Text>
            <Text style={shared.small}>{t('Válido de {start} até {end}', { start: b.formatDate(item.startsAt), end: b.formatDate(item.endsAt) })}</Text>
            {item.reviewReason ? <Text style={shared.body}>{t('Motivo: {reason}', { reason: item.reviewReason })}</Text> : null}
            {!item.removed ? <BrandButton label={t('Retirar')} variant="outline" onPress={() => void b.remove(item)} /> : null}
          </View>
        ))}
      </LoadState>
    </View>
  );
}

/** Equipe da empresa (dentro da aba "Plano"). */
export function TeamCard({ team: tm }: { team: CompanyTeam }) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <View style={shared.card}>
      <Text style={shared.sectionTitle}>{t('Equipe da empresa')}</Text>
      <Text style={shared.small}>{t('{count} de {limit} pessoas no plano.', { count: tm.members.length, limit: tm.limit })}</Text>
      <LoadState loading={tm.loading} error={tm.error} empty={false} errorText={t('Não foi possível carregar a equipe.')} emptyText="" onRetry={tm.retry}>
        {tm.members.map((member) => (
          <View key={member.id} style={styles.docRow}>
            <MaterialCommunityIcons name="account-circle-outline" size={24} color={brand.textMuted} />
            <View style={styles.flex}>
              <Text style={shared.body} numberOfLines={1}>
                {member.you ? t('Você') : member.email}
              </Text>
              <Text style={shared.small}>
                {t(COMMERCIAL_ROLE_LABEL[member.role])}
                {member.status === 'convidado' ? ` · ${t('Convite pendente')}` : ''}
              </Text>
            </View>
            {tm.canManage && !member.you ? (
              <Pressable onPress={() => void tm.remove(member)} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('Tirar da equipe')}>
                <MaterialCommunityIcons name="close" size={20} color={brand.textMuted} />
              </Pressable>
            ) : null}
          </View>
        ))}
      </LoadState>
      {tm.canManage ? (
        <View style={styles.invite}>
          <BrandField label={t('E-mail da pessoa')} value={tm.email} onChangeText={tm.setEmail} keyboardType="email-address" autoCapitalize="none" />
          <ChoiceChips
            label={t('Papel')}
            options={tm.roles.map((value) => ({ value, label: t(COMMERCIAL_ROLE_LABEL[value]) }))}
            selected={[tm.role]}
            onToggle={tm.setRole}
          />
          {tm.issues.map((issue) => (
            <Text key={issue} style={shared.error}>
              • {t(INVITE_ISSUE_LABEL[issue])}
            </Text>
          ))}
          <BrandButton label={t('Convidar')} variant="outline" onPress={() => void tm.invite()} loading={tm.inviting} />
          <Text style={shared.small}>{t('Editor cria e envia campanhas e benefícios. Somente leitura vê resultados. Só o responsável mexe no cadastro e na equipe.')}</Text>
        </View>
      ) : null}
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    flex: { flex: 1 },
    docRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingVertical: 6,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: brand.divider,
    },
    invite: { gap: 10, marginTop: 6, paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: brand.divider, borderRadius: Radius.sm },
  });
}

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { BrandField } from '@/components/brand-field';
import { type BrandColors, Radius } from '@/constants/brand';
import type { CampanhaNovaController, WizardProblem } from '@/features/comercial/campanha-nova.controller';
import { AdPostCard } from '@/features/comercial/sections/ad-post-card';
import { ChoiceChips, CommercialOff, LoadState, makeCommercialStyles, StatusPill } from '@/features/comercial/sections/comercial-ui';
import {
  AD_CTA_LABEL,
  AD_DRAFT_ISSUE_LABEL,
  AD_FORMAT_HINT,
  AD_FORMAT_LABEL,
  AD_WIZARD_STEP_LABEL,
  CAMPAIGN_OBJECTIVE_LABEL,
  CAMPAIGN_STATUS_LABEL,
  DECLARED_INTEREST_LABEL,
  SCHEDULE_ISSUE_LABEL,
  TARGETING_ISSUE_LABEL,
} from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import { msg } from '@/lib/i18n-msg';

const EXTRA_PROBLEM: Record<'poll' | 'objective', string> = {
  poll: msg('A enquete precisa de uma pergunta e de 2 a 4 opções.'),
  objective: msg('Escolha o objetivo da campanha.'),
};

function problemLabel(problem: WizardProblem): string {
  if (problem === 'poll' || problem === 'objective') return EXTRA_PROBLEM[problem];
  if (problem in AD_DRAFT_ISSUE_LABEL) return AD_DRAFT_ISSUE_LABEL[problem as keyof typeof AD_DRAFT_ISSUE_LABEL];
  if (problem in TARGETING_ISSUE_LABEL) return TARGETING_ISSUE_LABEL[problem as keyof typeof TARGETING_ISSUE_LABEL];
  return SCHEDULE_ISSUE_LABEL[problem as keyof typeof SCHEDULE_ISSUE_LABEL];
}

type Props = { controller: CampanhaNovaController };

export function CampanhaWizardSection({ controller: c }: Props) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  const styles = useMemo(() => makeStyles(brand), [brand]);
  if (!c.enabled) return <CommercialOff />;

  return (
    <LoadState loading={c.loading} error={c.error} empty={false} errorText={t('Não foi possível carregar o portal.')} emptyText="" onRetry={c.retry}>
      {!c.canCreate ? (
        <View style={shared.gap}>
        <Text style={shared.muted}>
          {!c.company
            ? t('Cadastre a empresa primeiro.')
            : c.planOk
              ? t('Campanhas ficam disponíveis depois que a empresa é verificada.')
              : t('O plano da empresa não inclui campanhas.')}
        </Text>
        <BrandButton label={t('Voltar ao portal')} variant="outline" onPress={c.finish} />
        </View>
      ) : (
        <View style={shared.gap}>
          <View style={styles.progress} accessibilityLabel={t('Etapa {n} de {total}', { n: c.step + 1, total: c.steps.length })}>
            {c.steps.map((name, index) => (
              <View key={name} style={[styles.segment, index <= c.step && styles.segmentDone]} />
            ))}
          </View>
          <Text style={shared.small}>
            {t('Etapa {n} de {total}', { n: c.step + 1, total: c.steps.length })} · {t(AD_WIZARD_STEP_LABEL[c.stepName])}
          </Text>

          {c.stepName === 'formato' ? (
            <View style={shared.gap}>
              {c.formats.map((format) => (
                <Pressable
                  key={format}
                  onPress={() => c.setFormat(format)}
                  style={[shared.card, c.format === format && styles.selected]}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: c.format === format }}
                >
                  <Text style={shared.title}>{t(AD_FORMAT_LABEL[format])}</Text>
                  <Text style={shared.muted}>{t(AD_FORMAT_HINT[format])}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}

          {c.stepName === 'midia' ? (
            <View style={shared.gap}>
              <Text style={shared.muted}>
                {c.format === 'interativa'
                  ? t('Imagem opcional na campanha interativa.')
                  : c.format === 'story'
                    ? t('Use imagens verticais (em pé).')
                    : t('Use imagens da sua própria empresa. Até 1,5 MB cada.')}
              </Text>
              <View style={styles.thumbs}>
                {c.media.map((item, index) => (
                  <View key={`${item.uri.slice(-24)}-${index}`} style={styles.thumb}>
                    <Image source={{ uri: item.uri }} style={styles.thumbImage} contentFit="cover" />
                    <Pressable onPress={() => c.removeImage(index)} style={styles.remove} accessibilityRole="button" accessibilityLabel={t('Remover imagem')}>
                      <MaterialCommunityIcons name="close" size={16} color={brand.onPrimary} />
                    </Pressable>
                  </View>
                ))}
              </View>
              <BrandButton label={t('Adicionar imagens')} variant="outline" trailingIcon="image-plus" onPress={c.addImages} />
              <Text style={shared.small}>{t('Vídeos ficam para quando a API puder guardar vídeos. Nenhum vídeo toca com som sozinho.')}</Text>
            </View>
          ) : null}

          {c.stepName === 'conteudo' ? (
            <View style={shared.gap}>
              <BrandField label={t('Título')} value={c.title} onChangeText={c.setTitle} required maxLength={60} />
              <BrandField label={t('Texto')} value={c.text} onChangeText={c.setText} required multiline maxLength={280} />
              <BrandField label={t('Descrição (opcional)')} value={c.description} onChangeText={c.setDescription} multiline maxLength={600} />
              {c.format === 'interativa' ? (
                <View style={shared.card}>
                  <Text style={shared.sectionTitle}>{t('Enquete')}</Text>
                  <BrandField label={t('Pergunta')} value={c.pollQuestion} onChangeText={c.setPollQuestion} required />
                  {c.pollOptions.map((option, index) => (
                    <BrandField
                      key={`opcao-${index}`}
                      label={t('Opção {n}', { n: index + 1 })}
                      value={option}
                      onChangeText={(value) => c.setPollOption(index, value)}
                      required={index < 2}
                    />
                  ))}
                  <Text style={shared.small}>{t('Não pergunte dados pessoais, saúde, família ou localização.')}</Text>
                </View>
              ) : null}
              <Text style={shared.sectionTitle}>{t('Botão de ação')}</Text>
              <ChoiceChips label={t('Botão de ação')} options={c.ctas.map((value) => ({ value, label: t(AD_CTA_LABEL[value]) }))} selected={c.cta ? [c.cta] : []} onToggle={c.setCta} />
              {c.cta === 'visitar_site' || c.cta === 'acessar_promocao' ? (
                <BrandField label={t('Endereço (https://)')} value={c.link} onChangeText={c.setLink} autoCapitalize="none" keyboardType="url" required />
              ) : null}
              {c.cta === 'conversar_whatsapp' ? (
                <BrandField label={t('WhatsApp da empresa com DDD')} value={c.whatsapp} onChangeText={c.setWhatsapp} keyboardType="phone-pad" required />
              ) : null}
              {c.warnings.length > 0 ? <Text style={shared.small}>{t(AD_DRAFT_ISSUE_LABEL.needs_proof)}</Text> : null}
            </View>
          ) : null}

          {c.stepName === 'objetivo' ? (
            <ChoiceChips
              label={t('Objetivo')}
              options={c.objectives.map((value) => ({ value, label: t(CAMPAIGN_OBJECTIVE_LABEL[value]) }))}
              selected={c.objective ? [c.objective] : []}
              onToggle={c.setObjective}
            />
          ) : null}

          {c.stepName === 'regiao' ? (
            <View style={shared.gap}>
              <View style={shared.row}>
                <View style={styles.uf}>
                  <BrandField label={t('UF')} value={c.uf} onChangeText={c.setUf} autoCapitalize="characters" maxLength={2} />
                </View>
                <View style={styles.flex}>
                  <BrandField label={t('Cidade')} value={c.city} onChangeText={c.setCity} />
                </View>
              </View>
              <BrandField label={t('Bairro ou região (opcional)')} value={c.region} onChangeText={c.setRegion} />
              <View style={shared.card}>
                <Text style={shared.sectionTitle}>{t('Raio (opcional)')}</Text>
                <BrandField label={t('Raio em km (1 a {max})', { max: c.radiusMax })} value={c.radius} onChangeText={c.setRadius} keyboardType="decimal-pad" />
                {c.center ? (
                  <View style={shared.row}>
                    <Text style={[shared.small, styles.flex]}>{t('Centro definido (aproximado, cerca de 100 m).')}</Text>
                    <BrandButton label={t('Limpar')} variant="outline" onPress={c.clearCenter} />
                  </View>
                ) : (
                  <BrandButton label={t('Usar minha localização como centro')} variant="outline" onPress={() => void c.useMyLocation()} loading={c.locating} />
                )}
              </View>
              <Text style={shared.sectionTitle}>{t('Interesses (opcional)')}</Text>
              <ChoiceChips
                label={t('Interesses')}
                options={c.interests.map((value) => ({ value, label: t(DECLARED_INTEREST_LABEL[value]) }))}
                selected={c.selectedInterests}
                onToggle={c.toggleInterest}
              />
              <Text style={shared.small}>
                {t('Interesses só valem para quem ligou anúncios por interesses. Não existe segmentação por casos, família, idade, saúde ou crianças.')}
              </Text>
            </View>
          ) : null}

          {c.stepName === 'orcamento' ? (
            <View style={shared.gap}>
              <View style={shared.row}>
                <View style={styles.flex}>
                  <BrandField label={t('Início (DD/MM/AAAA)')} value={c.startDate} onChangeText={c.setStartDate} keyboardType="number-pad" maxLength={10} />
                </View>
                <View style={styles.flex}>
                  <BrandField label={t('Fim (DD/MM/AAAA)')} value={c.endDate} onChangeText={c.setEndDate} keyboardType="number-pad" maxLength={10} />
                </View>
              </View>
              <BrandField label={t('Orçamento total (R$)')} value={c.budget} onChangeText={c.setBudget} keyboardType="decimal-pad" />
              <Text style={shared.small}>
                {t('O valor real depende da tabela de preços que a Nexora Prism ainda vai definir. Nada é cobrado nesta versão.')}
              </Text>
            </View>
          ) : null}

          {c.stepName === 'previa' && c.preview ? (
            <View style={shared.gap}>
              <Text style={shared.muted}>{t('Assim o anúncio aparece em Empresas.')}</Text>
              <AdPostCard ad={c.preview} />
            </View>
          ) : null}

          {c.stepName === 'envio' ? (
            <View style={shared.card}>
              <Text style={shared.title}>{t('Pronto para enviar')}</Text>
              <Text style={shared.body}>
                {t('A equipe confere o conteúdo, as imagens, o link e a região. Você recebe a resposta no portal. Nada aparece antes da aprovação.')}
              </Text>
            </View>
          ) : null}

          {c.stepName === 'analise' ? (
            <View style={shared.card}>
              <Text style={shared.title}>{t('Enviado para análise')}</Text>
              {c.sent ? <StatusPill label={t(CAMPAIGN_STATUS_LABEL[c.sent.status])} tone="wait" /> : null}
              <Text style={shared.body}>{t('A equipe pode aprovar, pedir alterações ou reprovar, sempre com o motivo.')}</Text>
            </View>
          ) : null}

          {c.stepName === 'publicacao' ? (
            <View style={shared.card}>
              <Text style={shared.title}>{t('Depois da aprovação')}</Text>
              <Text style={shared.body}>
                {t('A campanha entra no ar na data de início e sai sozinha no fim. Você pode pausar ou encerrar no portal.')}
              </Text>
              <Text style={shared.small}>
                {t('Enquanto a Nexora Prism não ativar a área comercial, nenhum anúncio aparece para as pessoas, mesmo aprovado.')}
              </Text>
            </View>
          ) : null}

          {c.problems.length > 0 ? (
            <View style={styles.problems}>
              {c.problems.map((problem) => (
                <Text key={problem} style={shared.error}>
                  • {t(problemLabel(problem))}
                </Text>
              ))}
            </View>
          ) : null}

          {c.step < 7 ? <BrandButton label={t('Continuar')} onPress={c.next} /> : null}
          {c.stepName === 'envio' ? <BrandButton label={t('Enviar para análise')} variant="blue" onPress={() => void c.send()} loading={c.sending} /> : null}
          {c.stepName === 'analise' ? <BrandButton label={t('Continuar')} onPress={c.showPublication} /> : null}
          {c.stepName === 'publicacao' ? <BrandButton label={t('Voltar ao portal')} onPress={c.finish} /> : null}
        </View>
      )}
    </LoadState>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    flex: { flex: 1 },
    uf: { width: 84 },
    progress: { flexDirection: 'row', gap: 4 },
    segment: { flex: 1, height: 4, borderRadius: 2, backgroundColor: brand.divider },
    segmentDone: { backgroundColor: brand.orange },
    selected: { borderColor: brand.orange, borderWidth: 2 },
    thumbs: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    thumb: { width: 96, height: 96, borderRadius: Radius.md, overflow: 'hidden' },
    thumbImage: { width: '100%', height: '100%' },
    remove: {
      position: 'absolute',
      top: 4,
      right: 4,
      width: 24,
      height: 24,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: brand.photoScrim,
    },
    problems: { gap: 4 },
  });
}

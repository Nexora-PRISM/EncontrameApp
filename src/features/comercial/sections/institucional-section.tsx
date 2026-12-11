import { useMemo } from 'react';
import { Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { BrandField } from '@/components/brand-field';
import { SettingsGroup, SettingsRow } from '@/components/settings-list';
import { SupportersGrid } from '@/components/supporters-grid';
import { openSupporterSite } from '@/features/apoiadores/use-supporter-site';
import type { ImpactoController, ParceirosController } from '@/features/comercial/institucional.controller';
import { ChoiceChips, CommercialOff, DemoBadge, DemoNotice, LoadState, makeCommercialStyles } from '@/features/comercial/sections/comercial-ui';
import { ORGANIZATION_KIND_LABEL, PARTNER_MODALITY_HINT, PARTNER_MODALITY_LABEL, PROPOSAL_TYPE_LABEL } from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

export function ImpactoSection({ controller: c }: { controller: ImpactoController }) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  if (!c.enabled) return <CommercialOff />;
  return (
    <View style={shared.gap}>
      <Text style={shared.muted}>
        {t('Campanhas de conscientização, prevenção e mobilização comunitária feitas com organizações e empresas apoiadoras.')}
      </Text>
      {c.demo ? <DemoNotice text={t('Campanhas e números desta tela são fictícios.')} /> : null}
      <LoadState
        loading={c.loading}
        error={c.error}
        empty={c.empty}
        errorText={t('Não foi possível carregar as campanhas.')}
        emptyText={t('Nenhuma campanha de impacto no momento.')}
        onRetry={c.retry}
      >
        {c.items.map((item) => (
          <View key={item.id} style={shared.card}>
            {item.demo ? <DemoBadge /> : null}
            <Text style={shared.title}>{item.title}</Text>
            <Text style={shared.body}>{item.summary}</Text>
            <Text style={shared.small}>
              {t('Organização: {name}', { name: item.organizer })} · {item.period}
            </Text>
            {item.supporters.length > 0 ? <Text style={shared.small}>{t('Apoio: {names}', { names: item.supporters.join(', ') })}</Text> : null}
            {item.results.map((result) => (
              <View key={result.label} style={shared.row}>
                <Text style={shared.title}>{result.value}</Text>
                <Text style={[shared.small, { flex: 1 }]}>{result.label}</Text>
              </View>
            ))}
            <Text style={shared.small}>{item.howToJoin}</Text>
            <BrandButton label={t('Quero participar')} variant="outline" onPress={() => void c.join(item.title)} />
          </View>
        ))}
      </LoadState>
      <Text style={shared.small}>{t('Resultados só aparecem com a fonte informada. Estimativas são identificadas como estimativas.')}</Text>
    </View>
  );
}

export function ParceirosSection({ controller: c }: { controller: ParceirosController }) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  if (!c.enabled) return <CommercialOff />;
  return (
    <View style={shared.gap}>
      <Text style={shared.muted}>
        {t('Organizações que apoiam o Encontra-me com contrato e autorização de uso da marca. Apoiar não dá acesso a dados de casos nem de quem usa o app.')}
      </Text>

      {c.supportersEnabled ? (
        <LoadState
          loading={c.loading}
          error={c.error}
          empty={c.partners.length === 0}
          errorText={t('Não foi possível carregar os parceiros.')}
          emptyText={t('Ainda não há parceiros publicados.')}
          onRetry={c.retry}
        >
          {c.demo ? <DemoNotice text={t('Organizações fictícias, só para demonstrar a página.')} /> : null}
          <SupportersGrid supporters={c.partners} onOpen={(item) => void openSupporterSite(item)} showNames />
        </LoadState>
      ) : null}

      <SettingsGroup title={t('Formas de apoiar')}>
        {c.modalities.map((modality) => (
          <SettingsRow key={modality} icon="handshake-outline" label={t(PARTNER_MODALITY_LABEL[modality])} description={t(PARTNER_MODALITY_HINT[modality])} />
        ))}
      </SettingsGroup>

      <View style={shared.card}>
        <Text style={shared.title}>{t('Enviar proposta')}</Text>
        <Text style={shared.sectionTitle}>{t('Tipo de proposta')}</Text>
        <ChoiceChips
          label={t('Tipo de proposta')}
          options={c.proposalTypes.map((value) => ({ value, label: t(PROPOSAL_TYPE_LABEL[value]) }))}
          selected={c.proposal ? [c.proposal] : []}
          onToggle={c.setProposal}
        />
        <Text style={shared.sectionTitle}>{t('Tipo de organização')}</Text>
        <ChoiceChips
          label={t('Tipo de organização')}
          options={c.organizationKinds.map((value) => ({ value, label: t(ORGANIZATION_KIND_LABEL[value]) }))}
          selected={c.kind ? [c.kind] : []}
          onToggle={c.setKind}
        />
        <BrandField label={t('Nome da organização')} value={c.organization} onChangeText={c.setOrganization} maxLength={120} />
        <BrandField label={t('Mensagem (opcional)')} value={c.message} onChangeText={c.setMessage} multiline maxLength={1500} />
        {c.formError ? <Text style={shared.error}>{c.formError}</Text> : null}
        <BrandButton label={t('Preparar e-mail da proposta')} onPress={() => void c.send()} />
        <Text style={shared.small}>{t('Abre o seu app de e-mail com a proposta pronta. Ela só chega à equipe quando você enviar.')}</Text>
      </View>
    </View>
  );
}

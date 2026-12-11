import { useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';

import { SettingsGroup, SettingsRow } from '@/components/settings-list';
import type { AtividadesController } from '@/features/comercial/atividades.controller';
import { AdPostCard } from '@/features/comercial/sections/ad-post-card';
import { BenefitCard, BenefitTermsSheet } from '@/features/comercial/sections/beneficios-section';
import { ChoiceChips, CommercialOff, CompanyAvatar, LoadState, makeCommercialStyles } from '@/features/comercial/sections/comercial-ui';
import { DECLARED_INTEREST_LABEL } from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import { msg } from '@/lib/i18n-msg';
import type { SponsoredAd } from '@/services/comercial/comercial.types';

type Props = { controller: AtividadesController };

/** Regras de publicidade (o que nunca é permitido). */
const AD_RULES = [
  msg('Anúncios ficam só em Empresas, Benefícios e Empresas perto de você. Nunca em alertas, casos, no mapa, nas notificações ou no "Pedir ajuda".'),
  msg('Todo anúncio é identificado como "Patrocinado" e passa pela análise da equipe antes de aparecer.'),
  msg('Nada de vídeo obrigatório, som automático ou janela que interrompe.'),
  msg('Desaparecimentos, alertas e avistamentos nunca viram propaganda.'),
  msg('Anúncios não podem imitar avisos de segurança nem usar o vermelho do "Pedir ajuda".'),
  msg('Empresas veem só números somados. Nunca nomes, contatos, localização exata ou quem viu.'),
  msg('Não há segmentação por casos, família, idade, saúde, crianças ou localização em segundo plano.'),
  msg('Dados pessoais nunca são vendidos.'),
] as const;

export function AtividadesSection({ controller: c }: Props) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  if (!c.enabled) return <CommercialOff />;

  const adList = (items: SponsoredAd[], empty: string) => (
    <LoadState loading={c.loading} error={c.error} empty={items.length === 0} errorText={t('Não foi possível carregar sua atividade.')} emptyText={empty} onRetry={c.retry}>
      {items.map((ad) => (
        <AdPostCard
          key={ad.id}
          ad={ad}
          handlers={{
            like: c.ads.like,
            save: c.ads.save,
            share: (item) => void c.ads.share(item),
            vote: c.ads.vote,
            cta: c.ads.cta,
            openCompany: c.ads.openCompany,
            more: () => undefined,
          }}
        />
      ))}
    </LoadState>
  );

  if (c.view === 'salvos') return <View style={shared.gap}>{adList(c.savedAds, t('Você ainda não salvou anúncios.'))}</View>;
  if (c.view === 'curtidas') return <View style={shared.gap}>{adList(c.likedAds, t('Você ainda não curtiu anúncios.'))}</View>;
  if (c.view === 'seguindo') {
    return (
      <LoadState loading={c.loading} error={c.error} empty={c.following.length === 0} errorText={t('Não foi possível carregar sua atividade.')} emptyText={t('Você ainda não segue empresas.')} onRetry={c.retry}>
        <View style={shared.gap}>
          {c.following.map((company) => (
            <Pressable key={company.id} onPress={() => c.go.company(company.id)} style={shared.row} accessibilityRole="button">
              <CompanyAvatar company={company} size={44} />
              <Text style={[shared.body, { flex: 1 }]}>{company.tradeName}</Text>
            </Pressable>
          ))}
        </View>
      </LoadState>
    );
  }
  if (c.view === 'beneficios') {
    return (
      <View style={shared.gap}>
        <LoadState loading={c.loading} error={c.error} empty={c.savedBenefits.length === 0} errorText={t('Não foi possível carregar sua atividade.')} emptyText={t('Você ainda não salvou benefícios.')} onRetry={c.retry}>
          {c.savedBenefits.map((benefit) => (
            <BenefitCard key={benefit.id} benefit={benefit} formatDate={c.formatDate} onSave={c.benefitActions.toggleSave} onTerms={c.benefitActions.showTerms} />
          ))}
        </LoadState>
        <BenefitTermsSheet actions={c.benefitActions} formatDate={c.formatDate} />
      </View>
    );
  }
  if (c.view === 'regras') {
    return (
      <View style={shared.card}>
        {AD_RULES.map((rule) => (
          <Text key={rule} style={shared.body}>
            • {t(rule)}
          </Text>
        ))}
      </View>
    );
  }

  return (
    <View style={shared.gap}>
      <SettingsGroup title={t('Sua atividade')}>
        <SettingsRow icon="bookmark-outline" label={t('Salvos')} value={String(c.savedAds.length)} onPress={() => c.open('salvos')} />
        <SettingsRow icon="heart-outline" label={t('Curtidas')} value={String(c.likedAds.length)} onPress={() => c.open('curtidas')} />
        <SettingsRow icon="storefront-outline" label={t('Empresas que você segue')} value={String(c.following.length)} onPress={() => c.open('seguindo')} />
        <SettingsRow icon="ticket-percent-outline" label={t('Benefícios salvos')} value={String(c.savedBenefits.length)} onPress={() => c.open('beneficios')} />
      </SettingsGroup>

      <SettingsGroup
        title={t('Anúncios')}
        footer={t('Desligado, você vê anúncios só pela região. Ligado, os interesses que você marcar também contam. Nada mais sobre você é usado.')}
      >
        <SettingsRow
          icon="tune-variant"
          label={t('Anúncios por interesses')}
          switchValue={c.prefs?.personalized ?? false}
          onSwitchChange={c.setPersonalized}
          disabled={c.prefs == null}
        />
        <SettingsRow icon="information-outline" label={t('Regras de publicidade')} onPress={() => c.open('regras')} />
      </SettingsGroup>
      {c.prefs?.personalized ? (
        <ChoiceChips
          label={t('Seus interesses')}
          options={c.interests.map((value) => ({ value, label: t(DECLARED_INTEREST_LABEL[value]) }))}
          selected={c.prefs.interests}
          onToggle={c.toggleInterest}
        />
      ) : null}
      {c.prefsError ? <Text style={shared.error}>{t('Não foi possível carregar suas preferências.')}</Text> : null}

      <SettingsGroup title={t('Encontra-me')}>
        <SettingsRow icon="ticket-percent-outline" label={t('Benefícios')} onPress={c.go.benefits} />
        <SettingsRow icon="map-marker-radius-outline" label={t('Empresas perto de você')} onPress={c.go.places} />
        <SettingsRow icon="hand-heart-outline" label={t('Impacto social')} onPress={c.go.impact} />
        <SettingsRow icon="handshake-outline" label={t('Encontra-me Parceiros')} onPress={c.go.partners} />
      </SettingsGroup>

      <SettingsGroup title={t('Para empresas')}>
        <SettingsRow icon="storefront-outline" label={t('Portal da empresa')} description={t('Cadastro, campanhas e resultados.')} onPress={c.go.portal} />
      </SettingsGroup>

      <SettingsGroup title={t('Privacidade')}>
        <SettingsRow icon="shield-check-outline" label={t('Seus dados nunca são vendidos')} description={t('Empresas recebem só números somados.')} />
        <SettingsRow
          icon="lifebuoy"
          label={t('Segurança é sempre gratuita')}
          description={t('Alertas, "Pedir ajuda", avistamentos e cadastro de desaparecimento nunca são pagos. Não há assinatura para pessoas.')}
        />
      </SettingsGroup>
    </View>
  );
}

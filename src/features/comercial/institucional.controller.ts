import { type Href } from 'expo-router';
import { useState } from 'react';

import { AppInfo } from '@/lib/app-info';
import { PARTNER_MODALITIES, PROPOSAL_TYPES, ORGANIZATION_KINDS, SUPPORTER_CATEGORY_TO_MODALITY, type OrganizationKind, type ProposalType } from '@/lib/comercial/patrocinadores';
import { ORGANIZATION_KIND_LABEL, PROPOSAL_TYPE_LABEL } from '@/lib/comercial/rotulos';
import { showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { tr, useT } from '@/lib/i18n';
import { useSafeBack } from '@/lib/safe-back';
import { openSupportEmail } from '@/lib/support';
import { useSessionUser } from '@/lib/use-session-user';
import { useImpactQuery } from '@/services/comercial/comercial.service';
import { useSupportersQuery } from '@/services/supporters/supporters.service';

/** "/impacto": campanhas de impacto social (conscientização, prevenção, mobilização). */
export function useImpactoController() {
  const goBack = useSafeBack('/empresas' as Href);
  const user = useSessionUser();
  const query = useImpactQuery();
  const items = query.data ?? [];
  return {
    goBack,
    enabled: env.commercialEnabled,
    loading: query.isLoading,
    error: query.isError,
    retry: () => {
      void query.refetch();
    },
    items,
    empty: items.length === 0,
    demo: items.some((item) => item.demo),
    join: async (title: string) => {
      const opened = await openSupportEmail({
        topic: 'duvida',
        message: tr('Olá! Quero participar ou apoiar a campanha "{title}".', { title }),
        accountEmail: user?.email,
      });
      if (!opened) showAlert(tr('Nenhum app de e-mail encontrado'), tr('Escreva para {email}.', { email: AppInfo.supportEmail }));
    },
  };
}

/**
 * "/parceiros": Encontra-me Parceiros. Mostra só quem já aparece em "Nossos apoiadores" (parceria ativa e marca
 * autorizada), explica as modalidades e prepara a proposta por e-mail. Nenhuma organização é citada como parceira
 * sem contrato e autorização.
 */
export function useParceirosController() {
  const t = useT();
  const goBack = useSafeBack('/empresas' as Href);
  const user = useSessionUser();
  const supporters = useSupportersQuery(false);
  const [proposal, setProposal] = useState<ProposalType | null>(null);
  const [kind, setKind] = useState<OrganizationKind | null>(null);
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | undefined>();
  const list = supporters.data ?? [];

  return {
    goBack,
    enabled: env.commercialEnabled,
    supportersEnabled: env.supportersEnabled,
    loading: supporters.isLoading,
    error: supporters.isError,
    retry: () => {
      void supporters.refetch();
    },
    partners: list.map((item) => ({ ...item, modality: SUPPORTER_CATEGORY_TO_MODALITY[item.category] })),
    demo: list.some((item) => item.demo === true),
    modalities: PARTNER_MODALITIES,
    proposalTypes: PROPOSAL_TYPES,
    organizationKinds: ORGANIZATION_KINDS,
    proposal,
    kind,
    organization,
    message,
    formError: error,
    setProposal: (value: ProposalType) => {
      setProposal(value);
      setError(undefined);
    },
    setKind: (value: OrganizationKind) => {
      setKind(value);
      setError(undefined);
    },
    setOrganization: (value: string) => setOrganization(value.slice(0, 120)),
    setMessage: (value: string) => setMessage(value.slice(0, 1500)),
    /** A proposta vai por e-mail e só chega à equipe quando a pessoa envia. Não há API de propostas ainda. */
    send: async () => {
      if (!proposal || !kind || organization.trim().length < 2) {
        setError(t('Escolha o tipo de proposta, o tipo de organização e informe o nome da organização.'));
        return;
      }
      const opened = await openSupportEmail({
        topic: 'duvida',
        message: [
          tr('Proposta de parceria — Encontra-me Parceiros'),
          `${tr('Organização')}: ${organization.trim()}`,
          `${tr('Tipo de organização')}: ${tr(ORGANIZATION_KIND_LABEL[kind])}`,
          `${tr('Tipo de proposta')}: ${tr(PROPOSAL_TYPE_LABEL[proposal])}`,
          '',
          message.trim(),
        ].join('\n'),
        accountEmail: user?.email,
      });
      if (!opened) showAlert(tr('Nenhum app de e-mail encontrado'), tr('Escreva para {email}.', { email: AppInfo.supportEmail }));
    },
  };
}

export type ImpactoController = ReturnType<typeof useImpactoController>;
export type ParceirosController = ReturnType<typeof useParceirosController>;

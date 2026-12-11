import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';

import { useShortDate } from '@/features/comercial/beneficios.controller';
import { commercialFail } from '@/features/comercial/use-ad-actions';
import { BENEFIT_KINDS, validateBenefit, type BenefitIssue, type BenefitKind } from '@/lib/comercial/beneficios';
import { COMPANY_DOCUMENTS, DOCUMENT_MAX_BYTES, missingDocuments, REQUIRED_DOCUMENTS, type CompanyDocument } from '@/lib/comercial/empresas';
import { can, INVITABLE_ROLES, validateInvite, type InvitableRole, type InviteIssue } from '@/lib/comercial/permissoes';
import { confirmAction, showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { tr } from '@/lib/i18n';
import { maskDate } from '@/lib/masks';
import { useBusinessActions, useMyBenefitsQuery, useTeamQuery } from '@/services/comercial/comercial.service';
import type { MyBenefit, MyCompany, TeamMember } from '@/services/comercial/comercial.types';

const base64Bytes = (base64: string) => Math.floor((base64.length * 3) / 4);

/** dd/mm/aaaa → ISO no fuso do aparelho (`end` = fim do dia). */
function dayIso(value: string, end: boolean): string {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!match) return 'invalida';
  const date = new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1]), end ? 23 : 0, end ? 59 : 0, end ? 59 : 0);
  return date.getDate() === Number(match[1]) ? date.toISOString() : 'invalida';
}

/** Documentos de verificação: foto ou imagem de cada documento, até 2 MB. */
export function useDocumentUpload(company: MyCompany | null) {
  const actions = useBusinessActions();
  const [sending, setSending] = useState<CompanyDocument | null>(null);
  const sent = (company?.documents ?? []).filter((doc) => doc.sent).map((doc) => doc.kind);

  return {
    all: COMPANY_DOCUMENTS,
    required: REQUIRED_DOCUMENTS,
    sent,
    missing: missingDocuments(sent),
    sending,
    canSend: company != null && !['aguardando_verificacao', 'suspenso'].includes(company.status),
    send: async (kind: CompanyDocument) => {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        showAlert(tr('Permissão necessária'), tr('Autorize o acesso à galeria para escolher uma foto.'));
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8, base64: true });
      const asset = result.canceled ? null : result.assets[0];
      if (!asset?.base64) return;
      if (base64Bytes(asset.base64) > DOCUMENT_MAX_BYTES) {
        showAlert(tr('Foto muito grande'), tr('A foto deve ter no máximo {maxMb} MB.', { maxMb: 2 }));
        return;
      }
      setSending(kind);
      try {
        await actions.uploadDocument.mutateAsync({ kind, dataUrl: `data:${asset.mimeType ?? 'image/jpeg'};base64,${asset.base64}` });
      } catch (failure) {
        commercialFail(failure);
      } finally {
        setSending(null);
      }
    },
  };
}

/** Benefícios criados pela empresa: formulário, lista e retirada. Cada um passa pela equipe. */
export function useCompanyBenefits(company: MyCompany | null) {
  const verified = company?.status === 'verificado';
  const query = useMyBenefitsQuery(company != null);
  const actions = useBusinessActions();
  const formatDate = useShortDate();
  const [kind, setKind] = useState<BenefitKind>('cupom');
  const [title, setTitle] = useState('');
  const [terms, setTerms] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [discount, setDiscount] = useState('');
  const [quantity, setQuantity] = useState('');
  const [issues, setIssues] = useState<BenefitIssue[]>([]);
  const allowed = company != null && company.planConfig.features.includes('promocoes') && can({ role: company.role, companyId: company.id }, 'beneficio.criar', company.id);

  const reset = () => {
    setTitle('');
    setTerms('');
    setStartDate('');
    setEndDate('');
    setDiscount('');
    setQuantity('');
    setIssues([]);
  };

  return {
    items: query.data ?? [],
    loading: query.isLoading,
    error: query.isError,
    retry: () => {
      void query.refetch();
    },
    canCreate: verified && allowed,
    reason: !verified ? 'unverified' : !allowed ? 'plan' : null,
    kinds: BENEFIT_KINDS,
    kind,
    setKind,
    title,
    setTitle: (value: string) => setTitle(value.slice(0, 80)),
    terms,
    setTerms: (value: string) => setTerms(value.slice(0, 1000)),
    startDate,
    setStartDate: (value: string) => setStartDate(maskDate(value)),
    endDate,
    setEndDate: (value: string) => setEndDate(maskDate(value)),
    discount,
    setDiscount: (value: string) => setDiscount(value.replace(/\D/g, '').slice(0, 3)),
    quantity,
    setQuantity: (value: string) => setQuantity(value.replace(/\D/g, '').slice(0, 6)),
    issues,
    formatDate,
    creating: actions.createBenefit.isPending,
    create: async () => {
      const payload = {
        kind,
        title,
        terms,
        startsAt: dayIso(startDate, false),
        endsAt: dayIso(endDate, true),
        discountPercent: discount ? Number(discount) : null,
        quantity: quantity ? Number(quantity) : null,
      };
      const found = validateBenefit({ ...payload, used: 0, removed: false });
      setIssues(found);
      if (found.length > 0) return;
      try {
        await actions.createBenefit.mutateAsync(payload);
        reset();
        showAlert(tr('Benefício enviado'), tr('A equipe confere antes de aparecer para as pessoas.'));
      } catch (failure) {
        commercialFail(failure);
      }
    },
    remove: async (benefit: MyBenefit) => {
      const ok = await confirmAction({
        title: tr('Retirar este benefício?'),
        message: tr('Ele sai da lista de benefícios e não volta.'),
        confirmLabel: tr('Retirar'),
      });
      if (ok) actions.removeBenefit.mutateAsync(benefit.id).catch(commercialFail);
    },
  };
}

/** Equipe da empresa: convidar editores e leitores dentro do limite do plano. */
export function useCompanyTeam(company: MyCompany | null) {
  const query = useTeamQuery(company != null);
  const actions = useBusinessActions();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<InvitableRole>('anunciante_editor');
  const [issues, setIssues] = useState<InviteIssue[]>([]);
  const members = query.data ?? [];
  const limit = company?.planConfig.limits.teamMembers ?? 1;
  const canManage = company != null && can({ role: company.role, companyId: company.id }, 'empresa.gerir_equipe', company.id);

  return {
    members,
    loading: query.isLoading,
    error: query.isError,
    retry: () => {
      void query.refetch();
    },
    limit,
    canManage,
    roles: INVITABLE_ROLES,
    email,
    setEmail: (value: string) => {
      setEmail(value.slice(0, 160));
      setIssues([]);
    },
    role,
    setRole,
    issues,
    inviting: actions.inviteMember.isPending,
    invite: async () => {
      const found = validateInvite(
        email,
        role,
        members.map((m) => m.email),
        members.length,
        limit,
      );
      setIssues(found);
      if (found.length > 0) return;
      try {
        await actions.inviteMember.mutateAsync({ email, role });
        setEmail('');
        if (env.useMocks) showAlert(tr('Convite registrado só na demonstração'), tr('Nenhum e-mail foi enviado.'));
        else showAlert(tr('Convite enviado'), tr('A pessoa recebe o convite por e-mail e entra na equipe ao aceitar.'));
      } catch (failure) {
        commercialFail(failure);
      }
    },
    remove: async (member: TeamMember) => {
      const ok = await confirmAction({
        title: tr('Tirar {email} da equipe?', { email: member.email }),
        confirmLabel: tr('Tirar da equipe'),
      });
      if (ok) actions.removeMember.mutateAsync(member.id).catch(commercialFail);
    },
  };
}

export type DocumentUpload = ReturnType<typeof useDocumentUpload>;
export type CompanyBenefits = ReturnType<typeof useCompanyBenefits>;
export type CompanyTeam = ReturnType<typeof useCompanyTeam>;

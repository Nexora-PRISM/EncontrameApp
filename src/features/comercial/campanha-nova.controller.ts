import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { type Href, useRouter } from 'expo-router';
import { useState } from 'react';

import { commercialFail } from '@/features/comercial/use-ad-actions';
import { planAllows } from '@/lib/comercial/assinaturas';
import { AD_WIZARD_STEPS, CAMPAIGN_OBJECTIVES, validateSchedule, type CampaignObjective, type CampaignScheduleIssue } from '@/lib/comercial/campanhas';
import { AD_CTAS, AD_LIMITS, validateAdDraft, type AdCta, type AdDraft, type AdDraftIssue, type AdFormat, type AdMedia } from '@/lib/comercial/publicidade';
import { DECLARED_INTERESTS, TARGETING_RADIUS_MAX_KM, validateTargeting, type DeclaredInterest, type Targeting, type TargetingIssue } from '@/lib/comercial/seguranca';
import { showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { tr } from '@/lib/i18n';
import { maskDate } from '@/lib/masks';
import { useSafeBack } from '@/lib/safe-back';
import { useBusinessActions, useMyCampaignsQuery, useMyCompanyQuery } from '@/services/comercial/comercial.service';
import type { SponsoredAd } from '@/services/comercial/comercial.types';

/** Formatos do criador. O destaque em "Perto de você" depende do endereço verificado e fica para depois. */
export const WIZARD_FORMATS: AdFormat[] = ['publicacao', 'story', 'carrossel', 'interativa'];

const MEDIA_ISSUES: AdDraftIssue[] = ['media_required', 'carousel_count', 'story_count', 'story_not_vertical', 'video_too_long'];
const CONTENT_ISSUES: AdDraftIssue[] = [
  'title_required',
  'title_too_long',
  'text_required',
  'text_too_long',
  'description_too_long',
  'cta_required',
  'link_invalid',
  'whatsapp_invalid',
  'missing_person_marketing',
  'imitates_safety_notice',
];
const IMAGE_MAX_BYTES = 1.5 * 1024 * 1024;

/** dd/mm/aaaa no fuso do aparelho; `end` = fim do dia. */
function localDay(value: string, end: boolean): Date | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!match) return null;
  const date = end ? new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1]), 23, 59, 59) : new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1]));
  return date.getDate() === Number(match[1]) ? date : null;
}

const base64Bytes = (base64: string) => Math.floor((base64.length * 3) / 4);

/** "/empresas/painel/nova": criador de anúncios em 10 etapas (formato → publicação). */
export function useCampanhaNovaController() {
  const router = useRouter();
  const goBackScreen = useSafeBack('/empresas/painel' as Href);
  const companyQuery = useMyCompanyQuery();
  const company = companyQuery.data ?? null;
  const campaignsQuery = useMyCampaignsQuery(company != null);
  const actions = useBusinessActions();

  const [step, setStep] = useState(0);
  const [format, setFormat] = useState<AdFormat>('publicacao');
  const [media, setMedia] = useState<AdMedia[]>([]);
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [description, setDescription] = useState('');
  const [cta, setCta] = useState<AdCta | null>(null);
  const [link, setLink] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState(['', '', '', '']);
  const [objective, setObjective] = useState<CampaignObjective | null>(null);
  const [uf, setUf] = useState('');
  const [city, setCity] = useState('');
  const [region, setRegion] = useState('');
  const [radius, setRadius] = useState('');
  const [center, setCenter] = useState<{ latitude: number; longitude: number } | null>(null);
  const [interests, setInterests] = useState<DeclaredInterest[]>([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [budget, setBudget] = useState('');
  const [problems, setProblems] = useState<WizardProblem[]>([]);
  const [sentId, setSentId] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);

  const draft: AdDraft = { format, title, text, description, media, cta, link, whatsapp };
  const issues = validateAdDraft(draft);
  const pollFilled = pollOptions.map((o) => o.trim()).filter(Boolean);
  const targeting: Targeting = {
    ...(uf.trim() ? { state: uf.trim().toUpperCase() } : {}),
    ...(city.trim() ? { city: city.trim() } : {}),
    ...(region.trim() ? { region: region.trim() } : {}),
    ...(radius.trim() ? { radiusKm: Number(radius.replace(',', '.')) } : {}),
    ...(center ? { center } : {}),
    ...(interests.length ? { interests } : {}),
  };
  const sent = (campaignsQuery.data ?? []).find((campaign) => campaign.id === sentId) ?? null;
  const planOk = company ? planAllows(company.planConfig, 'campanhas') : false;

  /** Monta o período a partir das datas (o início de hoje vira "agora"). */
  const schedule = (now: Date) => {
    const start = localDay(startDate, false);
    const end = localDay(endDate, true);
    const startsAt = start && start.getTime() < now.getTime() ? new Date(now.getTime() + 2 * 60 * 1000) : start;
    const cents = Math.round(Number(budget.replace(/\./g, '').replace(',', '.')) * 100);
    return {
      startsAt: startsAt ? startsAt.toISOString() : 'invalida',
      endsAt: end ? end.toISOString() : 'invalida',
      budgetCents: Number.isFinite(cents) ? cents : 0,
    };
  };

  /** Problemas que impedem sair da etapa atual. */
  const stepProblems = (index: number): WizardProblem[] => {
    const name = AD_WIZARD_STEPS[index];
    if (name === 'midia') return issues.filter((i) => MEDIA_ISSUES.includes(i));
    if (name === 'conteudo') {
      const list: WizardProblem[] = issues.filter((i) => CONTENT_ISSUES.includes(i));
      if (format === 'interativa' && (!pollQuestion.trim() || pollFilled.length < 2)) list.push('poll');
      return list;
    }
    if (name === 'objetivo') return objective ? [] : ['objective'];
    if (name === 'regiao') return validateTargeting(targeting as Record<string, unknown>);
    if (name === 'orcamento') return validateSchedule(schedule(new Date()), new Date());
    return [];
  };

  const next = () => {
    const found = stepProblems(step);
    setProblems(found);
    if (found.length === 0) setStep((current) => Math.min(current + 1, 7));
  };

  const addImages = async () => {
    const limit = format === 'story' ? AD_LIMITS.storyMaxItems : format === 'carrossel' ? AD_LIMITS.carouselMax : 1;
    if (media.length >= limit) {
      showAlert(tr('Limite de imagens'), tr('Este formato aceita até {count} imagens.', { count: limit }));
      return;
    }
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      showAlert(tr('Permissão necessária'), tr('Autorize o acesso à galeria para escolher uma foto.'));
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: limit > 1,
      selectionLimit: limit - media.length,
      quality: 0.7,
      base64: true,
    });
    if (result.canceled) return;
    const added: AdMedia[] = [];
    for (const asset of result.assets) {
      if (!asset.base64 || base64Bytes(asset.base64) > IMAGE_MAX_BYTES) {
        showAlert(tr('Foto muito grande'), tr('A foto deve ter no máximo {maxMb} MB.', { maxMb: 1.5 }));
        continue;
      }
      added.push({ kind: 'image', uri: `data:${asset.mimeType ?? 'image/jpeg'};base64,${asset.base64}`, width: asset.width, height: asset.height });
    }
    setMedia((current) => [...current, ...added].slice(0, limit));
    setProblems([]);
  };

  const preview: SponsoredAd | null = company
    ? {
        id: 'previa',
        format,
        company: {
          id: company.id,
          tradeName: company.form.tradeName,
          category: company.form.category === '' ? 'servicos' : company.form.category,
          verified: company.status === 'verificado',
          city: city.trim(),
          initials: company.form.tradeName.slice(0, 2).toUpperCase(),
          logoUri: company.form.logoUri,
          demo: company.demo,
        },
        title,
        text,
        description,
        media: media.map((m, index) => ({ ...m, caption: String(index + 1) })),
        cta: cta ?? 'conhecer_empresa',
        link: link || null,
        whatsapp: whatsapp || null,
        publishedAt: '',
        likes: 0,
        liked: false,
        saved: false,
        poll:
          format === 'interativa'
            ? { question: pollQuestion, options: pollFilled.map((label, index) => ({ id: String(index), label, votes: 0 })), votedOptionId: null }
            : null,
        demo: company.demo,
      }
    : null;

  return {
    enabled: env.commercialEnabled,
    loading: companyQuery.isLoading,
    error: companyQuery.isError,
    retry: () => {
      void companyQuery.refetch();
    },
    canCreate: company?.status === 'verificado' && planOk,
    planOk,
    company,
    steps: AD_WIZARD_STEPS,
    step,
    stepName: AD_WIZARD_STEPS[step],
    problems,
    warnings: issues.filter((i) => i === 'needs_proof'),
    goBack: () => {
      if (sentId || step === 0) goBackScreen();
      else {
        setProblems([]);
        setStep(step - 1);
      }
    },
    next,
    formats: WIZARD_FORMATS,
    format,
    setFormat: (value: AdFormat) => {
      setFormat(value);
      setMedia([]);
      setProblems([]);
    },
    media,
    addImages: () => void addImages(),
    removeImage: (index: number) => setMedia((current) => current.filter((_, i) => i !== index)),
    title,
    setTitle: (value: string) => setTitle(value.slice(0, AD_LIMITS.titleMax)),
    text,
    setText: (value: string) => setText(value.slice(0, AD_LIMITS.textMax)),
    description,
    setDescription: (value: string) => setDescription(value.slice(0, AD_LIMITS.descriptionMax)),
    ctas: AD_CTAS,
    cta,
    setCta,
    link,
    setLink,
    whatsapp,
    setWhatsapp,
    pollQuestion,
    setPollQuestion: (value: string) => setPollQuestion(value.slice(0, 120)),
    pollOptions,
    setPollOption: (index: number, value: string) => setPollOptions((current) => current.map((o, i) => (i === index ? value.slice(0, 40) : o))),
    objectives: CAMPAIGN_OBJECTIVES,
    objective,
    setObjective,
    uf,
    setUf: (value: string) => setUf(value.replace(/[^a-zA-Z]/g, '').slice(0, 2)),
    city,
    setCity,
    region,
    setRegion,
    radius,
    setRadius: (value: string) => setRadius(value.replace(/[^\d,.]/g, '').slice(0, 4)),
    radiusMax: TARGETING_RADIUS_MAX_KM,
    center,
    locating,
    /** Centro do raio: pede a localização uma vez (sem acompanhar) e arredonda para cerca de 100 m. */
    useMyLocation: async () => {
      setLocating(true);
      try {
        const permission = await Location.requestForegroundPermissionsAsync();
        if (permission.status !== 'granted') {
          showAlert(tr('Permissão necessária'), tr('Sem a localização, informe a cidade ou a região.'));
          return;
        }
        const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        const round = (n: number) => Math.round(n * 1000) / 1000;
        setCenter({ latitude: round(position.coords.latitude), longitude: round(position.coords.longitude) });
      } catch {
        showAlert(tr('Não foi possível obter a localização'), tr('Informe a cidade ou a região.'));
      } finally {
        setLocating(false);
      }
    },
    clearCenter: () => setCenter(null),
    interests: DECLARED_INTERESTS,
    selectedInterests: interests,
    toggleInterest: (value: DeclaredInterest) =>
      setInterests((current) => (current.includes(value) ? current.filter((i) => i !== value) : [...current, value])),
    startDate,
    setStartDate: (value: string) => setStartDate(maskDate(value)),
    endDate,
    setEndDate: (value: string) => setEndDate(maskDate(value)),
    budget,
    setBudget: (value: string) => setBudget(value.replace(/[^\d,]/g, '').slice(0, 10)),
    preview,
    sending: actions.createCampaign.isPending || actions.campaignAction.isPending,
    /** Etapa "Envio": cria a campanha e manda para a análise da equipe. */
    send: async () => {
      const now = new Date();
      const scheduleIssues = validateSchedule(schedule(now), now);
      if (scheduleIssues.length > 0) {
        setProblems(scheduleIssues);
        setStep(AD_WIZARD_STEPS.indexOf('orcamento'));
        return;
      }
      try {
        const created = await actions.createCampaign.mutateAsync({
          ad: draft,
          objective: objective ?? 'reconhecimento_marca',
          targeting,
          schedule: schedule(now),
          poll: format === 'interativa' ? { question: pollQuestion.trim(), options: pollFilled } : null,
        });
        await actions.campaignAction.mutateAsync({ id: created.id, action: 'enviar' });
        setSentId(created.id);
        setStep(AD_WIZARD_STEPS.indexOf('analise'));
      } catch (failure) {
        commercialFail(failure);
      }
    },
    sent,
    sentId,
    showPublication: () => setStep(AD_WIZARD_STEPS.indexOf('publicacao')),
    finish: () => router.replace('/empresas/painel' as Href),
  };
}

export type CampanhaNovaController = ReturnType<typeof useCampanhaNovaController>;
export type WizardProblem = AdDraftIssue | TargetingIssue | CampaignScheduleIssue | 'poll' | 'objective';

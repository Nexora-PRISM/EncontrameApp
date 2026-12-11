/**
 * Formatos de anúncio: publicação, story, carrossel, campanha interativa e presença no mapa. Tudo identificado como
 * patrocinado, sem som automático, sem vídeo obrigatório e sem janela que abre sozinha.
 */

export const AD_FORMATS = ['publicacao', 'story', 'carrossel', 'interativa', 'mapa'] as const;
export type AdFormat = (typeof AD_FORMATS)[number];

export const AD_CTAS = ['conhecer_empresa', 'acessar_promocao', 'visitar_site', 'conversar_whatsapp', 'ver_beneficio', 'participar'] as const;
export type AdCta = (typeof AD_CTAS)[number];

/** Interações registradas (e contadas) de verdade. */
export const AD_INTERACTIONS = ['curtir', 'salvar', 'compartilhar', 'conhecer_empresa', 'acessar_promocao', 'visitar_site', 'conversar_whatsapp'] as const;
export type AdInteraction = (typeof AD_INTERACTIONS)[number];

export type AdMedia = { kind: 'image' | 'video'; uri: string; width: number; height: number; durationSeconds?: number };

export type AdDraft = {
  format: AdFormat;
  title: string;
  text: string;
  description: string;
  media: AdMedia[];
  cta: AdCta | null;
  link: string;
  whatsapp: string;
};

export const AD_LIMITS = {
  titleMax: 60,
  textMax: 280,
  descriptionMax: 600,
  videoMaxSeconds: 30,
  carouselMin: 2,
  carouselMax: 10,
  storyMaxItems: 5,
} as const;

export type AdDraftIssue =
  | 'title_required'
  | 'title_too_long'
  | 'text_required'
  | 'text_too_long'
  | 'description_too_long'
  | 'media_required'
  | 'carousel_count'
  | 'story_count'
  | 'story_not_vertical'
  | 'video_too_long'
  | 'cta_required'
  | 'link_invalid'
  | 'whatsapp_invalid'
  | AdContentIssue;

const isHttps = (raw: string) => {
  try {
    const url = new URL(raw.trim());
    return url.protocol === 'https:' && url.hostname.includes('.') && !url.username && !url.password;
  } catch {
    return false;
  }
};

/** Problemas do anúncio. As questões de conteúdo vêm de `adContentIssues` (bloqueiam ou vão para análise). */
export function validateAdDraft(draft: AdDraft): AdDraftIssue[] {
  const issues: AdDraftIssue[] = [];
  const title = draft.title.trim();
  if (!title) issues.push('title_required');
  else if (title.length > AD_LIMITS.titleMax) issues.push('title_too_long');
  const text = draft.text.trim();
  if (!text) issues.push('text_required');
  else if (text.length > AD_LIMITS.textMax) issues.push('text_too_long');
  if (draft.description.trim().length > AD_LIMITS.descriptionMax) issues.push('description_too_long');

  const images = draft.media;
  if (draft.format !== 'interativa' && images.length === 0) issues.push('media_required');
  if (draft.format === 'carrossel' && (images.length < AD_LIMITS.carouselMin || images.length > AD_LIMITS.carouselMax)) issues.push('carousel_count');
  if (draft.format === 'story') {
    if (images.length > AD_LIMITS.storyMaxItems) issues.push('story_count');
    if (images.some((m) => m.height <= m.width)) issues.push('story_not_vertical');
  }
  if (images.some((m) => m.kind === 'video' && (m.durationSeconds ?? Infinity) > AD_LIMITS.videoMaxSeconds)) issues.push('video_too_long');

  if (!draft.cta) issues.push('cta_required');
  if (draft.cta === 'visitar_site' || draft.cta === 'acessar_promocao') {
    if (!isHttps(draft.link)) issues.push('link_invalid');
  } else if (draft.link.trim() && !isHttps(draft.link)) issues.push('link_invalid');
  if (draft.cta === 'conversar_whatsapp' && draft.whatsapp.replace(/\D/g, '').length < 12) issues.push('whatsapp_invalid');

  issues.push(...adContentIssues(`${title}\n${text}\n${draft.description}`));
  return issues;
}

/** Pode ir para a análise? (problemas de conteúdo que só pedem conferência não impedem o envio.) */
export function adDraftCanBeSubmitted(draft: AdDraft): boolean {
  return validateAdDraft(draft).every((issue) => issue === 'needs_proof');
}

export const adDraftBlocked = (issues: AdDraftIssue[]) => issues.some((issue) => (BLOCKING_AD_ISSUES as readonly string[]).includes(issue));

/** Vídeo nunca começa com som; o som só liga quando a pessoa toca. */
export const AD_VIDEO_DEFAULTS = Object.freeze({ muted: true, autoplayWithSound: false, loop: false });

// ---------------------------------------------------------------- conteúdo proibido em anúncios

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

/** Desaparecimentos, alertas e casos não podem virar mecanismo de marketing (campanha comercial). */
const MISSING_AS_MARKETING = [
  /desaparecid[oa]s?/,
  /pessoas? procurad[oa]s?/,
  /alerta de desaparecimento/,
  /ajude a encontrar/,
  /caso d[aoe] /,
  /avistamento/,
];

/** Anúncio que imita aviso de segurança do app (o vermelho e esses termos são do "Pedir ajuda"). */
const SAFETY_IMITATION = [/^\s*(alerta|urgente|emergencia|atencao)\b/, /\bligue 190\b/, /\bpedir ajuda\b/, /\bsinal de alerta\b/];

/** Promessas que a equipe precisa conferir antes de aprovar (não bloqueiam sozinhas). */
const NEEDS_PROOF = [/\bgratis\b/, /\b100%\b/, /\bgarantid[oa]\b/, /\bmelhor d[oa] (brasil|mundo)\b/];

export type AdContentIssue = 'missing_person_marketing' | 'imitates_safety_notice' | 'needs_proof';

/**
 * Problemas do texto de um anúncio comercial. `missing_person_marketing` e `imitates_safety_notice` impedem o envio;
 * `needs_proof` vai para a análise da equipe. Campanhas de impacto social seguem outras regras (não são anúncios).
 */
export function adContentIssues(text: string): AdContentIssue[] {
  const clean = normalize(text);
  const issues: AdContentIssue[] = [];
  if (MISSING_AS_MARKETING.some((rule) => rule.test(clean))) issues.push('missing_person_marketing');
  if (SAFETY_IMITATION.some((rule) => rule.test(clean))) issues.push('imitates_safety_notice');
  if (NEEDS_PROOF.some((rule) => rule.test(clean))) issues.push('needs_proof');
  return issues;
}

export const BLOCKING_AD_ISSUES: readonly AdContentIssue[] = ['missing_person_marketing', 'imitates_safety_notice'];

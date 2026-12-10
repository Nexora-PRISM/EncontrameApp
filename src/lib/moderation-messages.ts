import {
  moderateText,
  type ModerationCategory,
  type ModerationContext,
} from '@/lib/content-moderation';
import { confirmAction, showAlert } from '@/lib/dialog';
import { type Translate, ptTranslate, tr } from '@/lib/i18n';

/** Texto curto que explica por que a mensagem não pode ser publicada como está. */
export function moderationMessage(category: ModerationCategory, t: Translate = ptTranslate): string {
  switch (category) {
    case 'sexual':
      return t('Conteúdo sexual não é permitido no Encontra-me.');
    case 'minor-sexual':
      return t(
        'Conteúdo sexual envolvendo crianças ou adolescentes é crime. Se você tem informação sobre exploração, denuncie no Disque 100.',
      );
    case 'threat':
      return t('Ameaças não são permitidas. Se alguém ameaçou você, ligue 190.');
    case 'violence-incitement':
      return t('Não incentive violência nem "justiça com as próprias mãos". Leve a informação à polícia.');
    case 'self-harm-incitement':
      return t('Incentivar alguém a se machucar não é permitido.');
    case 'hate':
      return t('Ofensas e discriminação não são permitidas.');
    case 'insult':
      return t('Revise o texto: palavrões e ofensas não são permitidos aqui.');
    case 'personal-data':
      return t(
        'O texto parece ter telefone, e-mail, perfil ou endereço. Divulgar esses dados pode expor você e outras pessoas.',
      );
    case 'self-harm-risk':
      return t(
        'Parece que você está passando por um momento muito difícil. Você não precisa enfrentar isso sozinho(a): o CVV atende 24 horas pelo 188 (ligação gratuita).',
      );
  }
}

/**
 * Confere o texto antes de publicar e conversa com a pessoa quando precisa:
 * - bloqueado: explica o motivo e não publica;
 * - revisão (dados pessoais, termos ambíguos): pergunta se quer publicar assim mesmo;
 * - risco da própria pessoa: acolhe, mostra o CVV e deixa ela decidir se envia.
 * Resolve `true` quando pode seguir com o envio.
 */
export async function reviewBeforePublishing(
  text: string,
  context: ModerationContext = 'community',
): Promise<boolean> {
  const decision = moderateText(text, context);
  if (decision.action === 'allow') return true;
  const message = moderationMessage(decision.category, tr);
  if (decision.action === 'block') {
    showAlert(tr('Não foi possível publicar'), message);
    return false;
  }
  if (decision.action === 'support') {
    return confirmAction({
      title: tr('Estamos com você'),
      message,
      confirmLabel: tr('Enviar mensagem'),
      cancelLabel: tr('Voltar'),
    });
  }
  return confirmAction({
    title: tr('Revise antes de publicar'),
    message,
    confirmLabel: tr('Publicar assim mesmo'),
    cancelLabel: tr('Revisar'),
  });
}

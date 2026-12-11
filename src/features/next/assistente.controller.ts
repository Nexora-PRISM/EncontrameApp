import { type Href, useRouter } from 'expo-router';
import { useRef, useState } from 'react';

import { ASSISTANT_SUGGESTIONS } from '@/features/next/next-labels';
import { nextFail } from '@/features/next/next-shared';
import { env } from '@/lib/env';
import { msg } from '@/lib/i18n-msg';
import { isAllowedRoute } from '@/lib/next/assistente';
import { useSafeBack } from '@/lib/safe-back';
import { useNextActions } from '@/services/next/next.service';
import type { AssistantReply } from '@/services/next/next.types';

export type ChatMessage = {
  id: string;
  from: 'voce' | 'assistente';
  text: string;
  /** Texto do app (traduzido na tela) ou escrito pela pessoa (mostrado como está). */
  translate: boolean;
  reply?: AssistantReply;
};

const GREETING = msg('Oi! Explico como usar o Encontra-me e abro a tela certa para você. Em perigo agora, ligue 190.');

/**
 * "/assistente" (Encontra-me NEXT, demonstração, sem conta): respostas prontas, sem IA. Não identifica pessoas,
 * não encerra alertas, não acusa ninguém nem revela dados; só sugere telas de uma lista permitida.
 * Nada da conversa é guardado.
 */
export function useAssistenteController() {
  const router = useRouter();
  const goBack = useSafeBack('/novidades-next' as Href);
  const actions = useNextActions();
  const seq = useRef(1);
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 'm0', from: 'assistente', text: GREETING, translate: true }]);
  const [input, setInput] = useState('');

  const ask = async (text: string, translate: boolean) => {
    const clean = text.trim();
    if (!clean || actions.ask.isPending) return;
    const id = seq.current++;
    setMessages((current) => [...current, { id: `u${id}`, from: 'voce', text: clean, translate }]);
    setInput('');
    try {
      const reply = await actions.ask.mutateAsync(clean);
      setMessages((current) => [...current, { id: `a${id}`, from: 'assistente', text: reply.text, translate: true, reply }]);
    } catch (error) {
      nextFail(error);
    }
  };

  return {
    enabled: env.nextEnabled,
    goBack,
    messages,
    input,
    setInput,
    thinking: actions.ask.isPending,
    send: () => void ask(input, false),
    suggestions: ASSISTANT_SUGGESTIONS,
    /** A pergunta pronta vai em português para as regras; a tela mostra a tradução. */
    suggest: (text: string) => void ask(text, true),
    open: (route: string) => {
      if (isAllowedRoute(route)) router.push(route as Href);
    },
  };
}

export type AssistenteController = ReturnType<typeof useAssistenteController>;

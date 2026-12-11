import type { AllowedRoute } from '@/lib/next/assistente';
import type { AlertItem, AlertPreferences } from '@/lib/next/central-alertas';
import type { GuardianCaseStatus, GuardianRequestStatus, GuardianRequestType, GuardianSighting } from '@/lib/next/painel-familia';
import type { Indicator } from '@/lib/next/transparencia';

/** Tudo da demonstração vem com `demo: true` e nomes marcados "(exemplo)". */
type Demo = { demo: boolean };

/** Aviso da central. Título e texto são genéricos: nada de nome, idade ou foto. */
export type InboxItem = AlertItem & Demo & { title: string; body: string };

export type AlertCenter = { items: InboxItem[]; preferences: AlertPreferences };

export type GuardianCase = Demo & {
  id: string;
  personId: string;
  name: string;
  status: GuardianCaseStatus;
  since: string;
  city: string;
};

export type GuardianRequest = {
  id: string;
  type: GuardianRequestType;
  text: string;
  status: GuardianRequestStatus;
  createdAt: string;
  protocol: string;
  answer: string | null;
};

export type GuardianCaseDetail = GuardianCase & {
  sightings: GuardianSighting[];
  updates: { at: string; text: string }[];
  requests: GuardianRequest[];
};

export type TransparencySummary = Demo & { period: string; updatedAt: string; indicators: Indicator[] };

/** Resposta do assistente. `details`: itens que faltam numa descrição revisada (textos já marcados para tradução). */
export type AssistantReply = Demo & { text: string; route: AllowedRoute | null; routeLabel: string | null; refused: boolean; details: string[] };

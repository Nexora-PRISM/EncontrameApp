import type { AlertPreferences } from '@/lib/next/central-alertas';
import type { GuardianRequestType } from '@/lib/next/painel-familia';
import { env } from '@/lib/env';
import { nextAxiosRepository } from '@/services/next/next.axios.repository';
import { nextMockRepository } from '@/services/next/next.mock.repository';
import type {
  AlertCenter,
  AssistantReply,
  GuardianCase,
  GuardianCaseDetail,
  GuardianRequest,
  TransparencySummary,
} from '@/services/next/next.types';

/** Encontra-me NEXT (demonstração). Contrato em docs/evolucao/next/API.md. */
export interface NextRepository {
  alertCenter(): Promise<AlertCenter>;
  markRead(ids: string[]): Promise<AlertCenter>;
  savePreferences(prefs: AlertPreferences): Promise<AlertCenter>;
  guardianCases(): Promise<GuardianCase[]>;
  guardianCase(id: string): Promise<GuardianCaseDetail>;
  guardianRequest(caseId: string, type: GuardianRequestType, text: string): Promise<GuardianRequest>;
  transparency(): Promise<TransparencySummary>;
  assistant(text: string): Promise<AssistantReply>;
}

export function getNextRepository(): NextRepository {
  return env.useMocks ? nextMockRepository : nextAxiosRepository;
}

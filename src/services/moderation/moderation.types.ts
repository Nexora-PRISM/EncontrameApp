export type ModerationTargetType = 'GroupMessage' | 'MissingPerson' | 'SafetyNote' | 'Group';

export type ModerationReason = 'abuse' | 'false_info' | 'scam' | 'other';

export interface ReportContentPayload {
  targetType: ModerationTargetType;
  targetId: string;
  reason: ModerationReason;
}

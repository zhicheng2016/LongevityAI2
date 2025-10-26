export enum EvidenceStrength {
  Strong = 'Strong',
  Moderate = 'Moderate',
  Weak = 'Weak',
  NoEvidence = 'No Evidence',
}

export interface LongevityAnalysis {
  evidenceStrength: EvidenceStrength;
  evidenceScore: number;
  evidenceScoreRationale: string;
  summary: string;
  sources: { title: string; url: string }[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'error';
  content: string | LongevityAnalysis;
}

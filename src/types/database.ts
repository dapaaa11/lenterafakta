export type FactCheckStatus = 'HOAKS' | 'FAKTA' | 'SEBAGIAN_BENAR';

export type ReportStatus = 'MENUNGGU' | 'DIPERIKSA' | 'SELESAI' | 'DITOLAK';

export const FACT_CHECK_CATEGORIES = [
  'Semua',
  'Kesehatan',
  'Penipuan & Phishing',
  'Bantuan Sosial',
  'Politik & Publik',
  'Umum',
] as const;

export const REPORT_CATEGORIES = [
  'Kesehatan',
  'Penipuan & Phishing',
  'Bantuan Sosial',
  'Politik & Publik',
  'Umum',
] as const;

export interface FactCheck {
  id: string;
  title: string;
  claim_text: string;
  category: string;
  status: FactCheckStatus;
  explanation: string;
  reference_url: string | null;
  reference_name: string | null;
  created_at: string;
}

export interface Report {
  id: string;
  ticket_code: string;
  reporter_name: string;
  claim_content: string;
  evidence_url: string | null;
  category: string;
  status: ReportStatus;
  admin_note: string | null;
  created_at: string;
}

export interface LiteracyModule {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  read_time_minutes: number;
  created_at: string;
}

export interface QuizQuestion {
  id: string;
  caseTitle: string;
  claimText: string;
  category: string;
  correctAnswer: 'FAKTA' | 'HOAKS';
  explanation: string;
  sourceHint: string;
}

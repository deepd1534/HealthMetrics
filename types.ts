export type TrendDirection = 'up' | 'down' | 'flat';

export interface MetricTrend {
  value: number | string;
  direction: TrendDirection;
  percentageChange: number;
}

export interface MetricHistory {
  date: string;
  value: number;
}

export interface RelationshipMetrics {
  csat: number;
  csatTrend: MetricTrend;
  nps: number;
  npsTrend: MetricTrend;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  avgResponseTime: string; // e.g., "2.4h"
  history: MetricHistory[]; // Generic history for drill-down
}

export interface FinancialMetrics {
  mrr: number;
  mrrTrend: MetricTrend;
  arr: number;
  revenueChange: number; // percentage
  invoicesPaid: number;
  invoicesTotal: number;
  history: MetricHistory[];
}

export interface SupportMetrics {
  openTickets: number;
  openTicketsTrend: MetricTrend;
  escalations: number;
  avgResolutionTime: string; // e.g., "14h"
  history: MetricHistory[];
}

export interface Customer {
  id: string;
  name: string;
  industry: string;
  status: 'Active' | 'Inactive';
  joinDate: string; // ISO Date
  logoUrl?: string;
  healthScore: number;
  healthScoreTrend: MetricTrend;
  relationship: RelationshipMetrics;
  financial: FinancialMetrics;
  support: SupportMetrics;
}

export type TimeRange = 'MTD' | 'QTD' | 'YTD' | 'Custom';
export type ViewMode = 'Table' | 'Chart';
export type MetricCategory = 'RELATIONSHIP' | 'FINANCIAL' | 'SUPPORT';

export interface TokenUsage {
  _id: string;
  documentId: string;
  service: "incident" | "complaint" | "whs" | "bsp";
  model: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  createdAt: string;
}

export interface SummaryResponse {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  records: number;
  uniqueModels: number;
  uniqueServices: number;
  firstAt: string | null;
  lastAt: string | null;
}

export interface MonthlyUsageItem {
  month: string; // ISO string
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  records: number;
}

export type MonthlyUsageResponse = MonthlyUsageItem[];

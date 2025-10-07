import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type {
  MonthlyUsageResponse,
  SummaryResponse,
  TokenUsage,
} from "../types/tokenUsage";

const baseURL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL,
});

// --- hooks ---
export const useTokenSummary = () =>
  useQuery<SummaryResponse>({
    queryKey: ["tokenSummary"],
    queryFn: async () => {
      const { data } = await api.get<{ data: SummaryResponse }>(
        "/token-usages/summary",
        { params: { view: "summary" } }
      );
      return data.data;
    },
  });

export const useMonthlyUsage = () =>
  useQuery<MonthlyUsageResponse>({
    queryKey: ["monthlyUsage"],
    queryFn: async () => {
      const { data } = await api.get<{ data: MonthlyUsageResponse }>(
        "/token-usages/monthly",
        { params: { view: "monthly" } }
      );
      return data.data;
    },
  });

export const useAllTokenUsages = () =>
  useQuery<TokenUsage[]>({
    queryKey: ["allTokenUsages"],
    queryFn: async () => {
      const { data } = await api.get<{ data: TokenUsage[] }>("/token-usages", {
        params: { view: "all" },
      });
      return data.data;
    },
  });

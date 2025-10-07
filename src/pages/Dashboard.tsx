import { useMonthlyUsage, useTokenSummary } from "../api/tokenUsageApi";
import MonthlyChart from "../components/MonthlyChart";
import SummaryCards from "../components/SummaryCards";

export default function Dashboard() {
  const { data: summary, isLoading: loadingSummary } = useTokenSummary();
  const { data: monthly, isLoading: loadingMonthly } = useMonthlyUsage();

  if (loadingSummary || loadingMonthly) return <p>Loading...</p>;

  return (
    <div className="space-y-6">
      <SummaryCards summary={summary} />
      <MonthlyChart data={monthly} />
    </div>
  );
}

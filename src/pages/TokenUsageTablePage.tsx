import { useAllTokenUsages } from "../api/tokenUsageApi";
import UsageTable from "../components/UsageTable";

export default function TokenUsageTablePage() {
  const { data, isLoading } = useAllTokenUsages();

  if (isLoading) return <p>Loading...</p>;

  return <UsageTable data={data} />;
}

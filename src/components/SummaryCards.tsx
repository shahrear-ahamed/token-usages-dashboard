import type { SummaryResponse } from "../types/tokenUsage";

interface Props {
  summary?: SummaryResponse;
}

export default function SummaryCards({ summary }: Props) {
  if (!summary) return null;

  const items = [
    { label: "Total Tokens", value: summary.totalTokens },
    { label: "Prompt Tokens", value: summary.promptTokens },
    { label: "Completion Tokens", value: summary.completionTokens },
    { label: "Records", value: summary.records },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((item) => (
        <Card key={item.label} label={item.label} value={item.value} />
      ))}
    </div>
  );
}

function Card({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white shadow rounded p-4">
      <h3 className="text-sm text-gray-500">{label}</h3>
      <p className="text-xl font-semibold">{value}</p>
    </div>
  );
}

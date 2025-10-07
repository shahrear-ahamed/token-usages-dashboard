import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MonthlyUsageResponse } from "../types/tokenUsage";

interface Props {
  data?: MonthlyUsageResponse;
}

export default function MonthlyChart({ data }: Props) {
  if (!data) return null;

  const chartData = data.map((item) => ({
    month: new Date(item.month).toLocaleString("en-AU", {
      month: "short",
      year: "numeric",
    }),
    tokens: item.totalTokens,
  }));

  return (
    <div className="bg-white p-4 shadow rounded">
      <h3 className="text-lg font-semibold mb-4">Monthly Token Usage</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="tokens"
            stroke="#6366f1"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

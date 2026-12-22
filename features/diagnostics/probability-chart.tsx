"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toPercent } from "@/lib/utils-app";

export function ProbabilityChart({
  probabilities,
}: {
  probabilities?: Record<string, number> | null;
}) {
  const data = Object.entries(probabilities || {}).map(([name, value]) => ({
    name,
    value: Math.round(toPercent(value) * 100) / 100,
  }));

  if (data.length === 0) {
    return (
      <p className="rounded-xl bg-[#f2f8fa] px-4 py-8 text-center text-sm text-[#58718c]">
        Probability distribution unavailable.
      </p>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 24 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#d9e5eb" />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#36516d" }} interval={0} angle={-20} textAnchor="end" height={50} />
          <YAxis unit="%" tick={{ fontSize: 12, fill: "#36516d" }} />
          <Tooltip
            formatter={(value) => [`${value}%`, "Probability"]}
            contentStyle={{ backgroundColor: "#ffffff", border: "1px solid #d9e5eb", borderRadius: "8px", color: "#062364" }}
          />
          <Bar dataKey="value" fill="#0099b3" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

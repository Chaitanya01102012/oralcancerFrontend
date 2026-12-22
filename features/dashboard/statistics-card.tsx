import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function StatisticsCard({
  total,
  lastDate,
}: {
  total: number;
  lastDate?: string | null;
}) {
  return (
    <Card className="border-[#d9e5eb] bg-[#ffffff] shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg text-[#062364]">Quick Statistics</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#0099b3]/10 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-[#0099b3]">
            Total Diagnostics
          </p>
          <p className="mt-2 text-3xl font-semibold text-[#062364]">{total}</p>
        </div>
        <div className="rounded-xl bg-[#f2f8fa] p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-[#58718c]">
            Last Diagnostic
          </p>
          <p className="mt-2 text-sm font-semibold text-[#062364]">
            {lastDate ? new Date(lastDate).toLocaleDateString() : "—"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}


import { IndianRupee } from "lucide-react";
import Card from "../ui/card/Card";
import { weeklySales } from "../../data/dashboardData";

export default function SalesOverview() {
  const maxSales = Math.max(...weeklySales.map((item) => item.sales));

  return (
    <Card className="min-w-0 shadow-md rounded-xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-[var(--color-heading)]">Sales Overview</h2>
          <p className="mt-1 text-sm text-gray-400">Weekly sales performance</p>
        </div>
        <span className="rounded-lg bg-green-50 px-3 py-2 text-sm font-semibold text-green-700">
          This Week
        </span>
      </div>

      <div className="mb-5">
        <h3 className="flex items-center gap-1 text-2xl font-bold text-[var(--color-heading)]">
          <IndianRupee size={21} />
          45,850
        </h3>
        <p className="mt-1 text-sm text-green-600">12.5% increase from last week</p>
      </div>

      <div className="flex h-52 items-end justify-between gap-2">
        {weeklySales.map((item) => (
          <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
            <div className="flex h-full w-full items-end">
              <div
                title={`₹${item.sales.toLocaleString("en-IN")}`}
                className="w-full rounded-t-md bg-[var(--color-secondary)] transition-all hover:opacity-75"
                style={{ height: `${(item.sales / maxSales) * 100}%` }}
              />
            </div>
            <span className="text-xs text-gray-500">{item.day}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

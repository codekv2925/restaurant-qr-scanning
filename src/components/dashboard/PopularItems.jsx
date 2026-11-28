
import { Award } from "lucide-react";
import Card from "../ui/card/Card";
import { popularItems } from "../../data/dashboardData";

export default function PopularItems() {
  return (
    <Card className="min-w-0 shadow-md rounded-xl">
      <div className="mb-5 flex items-center gap-2">
        <Award className="text-amber-500" size={22} />
        <div>
          <h2 className="font-bold text-[var(--color-heading)]">Popular Items</h2>
          <p className="mt-1 text-sm text-gray-400">Best-selling menu items</p>
        </div>
      </div>

      <div className="space-y-4">
        {popularItems.map((item, index) => (
          <div key={item.name} className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 font-bold text-gray-600">
                {index + 1}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-400">{item.category}</p>
              </div>
            </div>

            <div className="shrink-0 text-right">
              <p className="text-sm font-semibold text-gray-800">{item.revenue}</p>
              <p className="text-xs text-gray-400">{item.orders} orders</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

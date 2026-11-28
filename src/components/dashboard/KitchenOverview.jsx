
import { Clock3, ChefHat } from "lucide-react";
import Card from "../ui/card/Card";
import StatusBadge from "../ui/badge/StatusBadge";
import { kitchenOrders } from "../../data/dashboardData";

export default function KitchenOverview() {
  return (
    <Card className="min-w-0 shadow-md rounded-xl">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-[var(--color-heading)]">Kitchen Overview</h2>
          <p className="mt-1 text-sm text-gray-400">Live kitchen order status</p>
        </div>
        <ChefHat className="text-[var(--color-secondary)]" size={23} />
      </div>

      <div className="space-y-4">
        {kitchenOrders.map((order) => (
          <div key={order.id} className="rounded-xl border border-gray-100 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-[var(--color-heading)]">{order.id}</p>
                <p className="mt-1 text-xs text-gray-400">{order.table}</p>
              </div>
              <StatusBadge status={order.status} />
            </div>

            <p className="mt-3 text-sm text-gray-600">{order.items}</p>

            <div className="mt-3 flex items-center gap-1 text-xs text-gray-400">
              <Clock3 size={14} />
              {order.time}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

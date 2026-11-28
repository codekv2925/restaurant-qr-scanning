
import { ArrowRight } from "lucide-react";
import Card from "../ui/card/Card";
import StatusBadge from "../ui/badge/StatusBadge";
import { recentOrders } from "../../data/dashboardData";

export default function RecentOrders() {
  return (
    <Card className="min-w-0 shadow-md rounded-xl">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-[var(--color-heading)]">Recent Orders</h2>
          <p className="mt-1 text-sm text-gray-400">Latest restaurant orders</p>
        </div>

        <button className="flex shrink-0 items-center gap-1 text-sm font-semibold text-[var(--color-secondary)] hover:underline">
          View All <ArrowRight size={16} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead>
            <tr className="border-b border-gray-100 text-xs uppercase text-gray-400">
              <th className="pb-3 font-medium">Order ID</th>
              <th className="pb-3 font-medium">Customer</th>
              <th className="pb-3 font-medium">Items</th>
              <th className="pb-3 font-medium">Type</th>
              <th className="pb-3 font-medium">Amount</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Time</th>
            </tr>
          </thead>

          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id} className="border-b border-gray-50 last:border-0">
                <td className="py-4 text-sm font-semibold text-[var(--color-primary)]">
                  {order.id}
                </td>
                <td className="py-4 text-sm text-gray-700">{order.customer}</td>
                <td className="py-4 text-sm text-gray-500">{order.items}</td>
                <td className="py-4 text-sm text-gray-500">{order.type}</td>
                <td className="py-4 text-sm font-semibold text-gray-800">{order.amount}</td>
                <td className="py-4">
                  <StatusBadge status={order.status} />
                </td>
                <td className="py-4 text-sm text-gray-500">{order.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

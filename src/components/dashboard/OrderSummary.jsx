
import Card from "../ui/card/Card";
import { orderSummary } from "../../data/dashboardData";

export default function OrderSummary() {
  const totalOrders = orderSummary.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card className="min-w-0 shadow-md rounded-xl">
      <div className="mb-6">
        <h2 className="font-bold text-[var(--color-heading)]">Order Summary</h2>
        <p className="mt-1 text-sm text-gray-400">Today's order breakdown</p>
      </div>

      <div className="mb-5">
        <h3 className="text-3xl font-bold text-[var(--color-heading)]">
          {totalOrders}
        </h3>
        <p className="text-sm text-gray-400">Total orders</p>
      </div>

      <div className="mb-5 flex h-3 overflow-hidden rounded-full bg-gray-100">
        {orderSummary.map((item) => (
          <div
            key={item.status}
            className={item.color}
            style={{ width: `${(item.count / totalOrders) * 100}%` }}
            title={`${item.status}: ${item.count}`}
          />
        ))}
      </div>

      <div className="space-y-4">
        {orderSummary.map((item) => (
          <div key={item.status} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`h-3 w-3 rounded-full ${item.color}`} />
              <span className="text-sm text-gray-600">{item.status}</span>
            </div>
            <span className="text-sm font-semibold text-gray-800">{item.count}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

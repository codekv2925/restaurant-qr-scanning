import DashboardStats from "../../../components/dashboard/DashboardStats";
import SalesOverview from "../../../components/dashboard/SalesOverview";
import OrderSummary from "../../../components/dashboard/OrderSummary";
import RecentOrders from "../../../components/dashboard/RecentOrders";
import KitchenOverview from "../../../components/dashboard/KitchenOverview";
import TableOverview from "../../../components/dashboard/TableOverview";
import PopularItems from "../../../components/dashboard/PopularItems";
import Reservations from "../../../components/dashboard/Reservations";
import StaffOverview from "../../../components/dashboard/StaffOverview";

export default function Dashboard() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-[var(--color-heading)]">
          Owner Dashboard
        </h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Complete overview of your restaurant.
        </p>
      </div>

      <DashboardStats />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <SalesOverview />
        <OrderSummary />
      </div>

      <RecentOrders />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <KitchenOverview />
        <TableOverview />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <PopularItems />
        <Reservations />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <StaffOverview />
      </div>

    </div>
  );
}
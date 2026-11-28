import RecentOrders from "../../../components/dashboard/RecentOrders";
import TableOverview from "../../../components/dashboard/TableOverview";
import Reservations from "../../../components/dashboard/Reservations";

export default function Dashboard() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-[var(--color-heading)]">
          Service Staff Dashboard
        </h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Manage tables, customer orders and reservations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <TableOverview />
        <Reservations />
      </div>

      <RecentOrders />

    </div>
  );
}
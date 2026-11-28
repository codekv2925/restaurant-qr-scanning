import KitchenOverview from "../../../components/dashboard/KitchenOverview";

export default function Dashboard() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-[var(--color-heading)]">
          Kitchen Dashboard
        </h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Monitor and manage kitchen orders.
        </p>
      </div>

      <KitchenOverview />

    </div>
  );
}
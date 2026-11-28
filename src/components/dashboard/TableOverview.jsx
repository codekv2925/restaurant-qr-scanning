
import Card from "../ui/card/Card";
import { tables } from "../../data/dashboardData";

const statusStyles = {
  Available: "border-green-200 bg-green-50 text-green-700",
  Occupied: "border-red-200 bg-red-50 text-red-700",
  Reserved: "border-purple-200 bg-purple-50 text-purple-700",
};

export default function TableOverview() {
  const available = tables.filter((table) => table.status === "Available").length;
  const occupied = tables.filter((table) => table.status === "Occupied").length;
  const reserved = tables.filter((table) => table.status === "Reserved").length;

  return (
    <Card className="min-w-0 shadow-md rounded-xl">
      <div className="mb-5">
        <h2 className="font-bold text-[var(--color-heading)]">Table Overview</h2>
        <p className="mt-1 text-sm text-gray-400">Current table availability</p>
      </div>

      <div className="mb-5 grid grid-cols-3 gap-2">
        <div className="rounded-lg bg-green-50 p-3 text-center">
          <p className="text-xl font-bold text-green-700">{available}</p>
          <p className="text-xs text-green-700">Available</p>
        </div>
        <div className="rounded-lg bg-red-50 p-3 text-center">
          <p className="text-xl font-bold text-red-700">{occupied}</p>
          <p className="text-xs text-red-700">Occupied</p>
        </div>
        <div className="rounded-lg bg-purple-50 p-3 text-center">
          <p className="text-xl font-bold text-purple-700">{reserved}</p>
          <p className="text-xs text-purple-700">Reserved</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {tables.map((table) => (
          <div
            key={table.number}
            className={`rounded-xl border p-3 text-center ${statusStyles[table.status] || ""}`}
          >
            <p className="text-lg font-bold">T{table.number}</p>
            <p className="mt-1 text-[10px] font-medium">{table.status}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

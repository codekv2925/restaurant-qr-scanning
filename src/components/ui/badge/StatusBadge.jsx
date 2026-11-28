
const statusClasses = {
  Pending: "bg-amber-50 text-amber-700",
  Preparing: "bg-orange-50 text-orange-700",
  Ready: "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
  Occupied: "bg-red-50 text-red-700",
  Available: "bg-emerald-50 text-emerald-700",
  Reserved: "bg-purple-50 text-purple-700",
  Confirmed: "bg-emerald-50 text-emerald-700",
  Critical: "bg-red-50 text-red-700",
  "Low Stock": "bg-orange-50 text-orange-700",
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses[status] || "bg-slate-100 text-slate-600"}`}>
      {status}
    </span>
  );
}

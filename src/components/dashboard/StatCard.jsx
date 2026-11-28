
import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatCard({
  title,
  value,
  change,
  subtitle,
  icon: Icon,
  positive = true,
}) {
  return (
    <div className="dashboard-card min-w-0 p-5 shadow-md rounded-xl">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-[var(--color-heading)]">
            {value}
          </h3>
        </div>

        {Icon && (
          <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
            <Icon size={22} />
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {positive ? (
          <TrendingUp size={16} className="text-green-600" />
        ) : (
          <TrendingDown size={16} className="text-red-600" />
        )}

        <span className={`text-sm font-semibold ${positive ? "text-green-600" : "text-red-600"}`}>
          {change}
        </span>

        <span className="text-xs text-gray-400">{subtitle}</span>
      </div>
    </div>
  );
}

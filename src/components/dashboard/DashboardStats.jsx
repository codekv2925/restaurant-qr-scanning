
import { dashboardStats } from "../../data/dashboardData";
import StatCard from "./StatCard";

export default function DashboardStats() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {dashboardStats.map((item) => (
        <StatCard key={item.title} {...item} />
      ))}
    </div>
  );
}

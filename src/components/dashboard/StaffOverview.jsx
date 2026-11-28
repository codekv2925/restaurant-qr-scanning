
import { Users, UserRound } from "lucide-react";
import Card from "../ui/card/Card";
import { staffSummary } from "../../data/dashboardData";

export default function StaffOverview() {
  const totalStaff = staffSummary.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card className="min-w-0 shadow-md rounded-xl">
      <div className="mb-5 flex items-center gap-2">
        <Users className="text-[var(--color-secondary)]" size={22} />
        <div>
          <h2 className="font-bold text-[var(--color-heading)]">Staff Overview</h2>
          <p className="mt-1 text-sm text-gray-400">Restaurant team summary</p>
        </div>
      </div>

      <div className="mb-5 rounded-xl bg-blue-50 p-4">
        <p className="text-sm text-blue-700">Total Staff Members</p>
        <h3 className="mt-1 text-3xl font-bold text-blue-900">{totalStaff}</h3>
      </div>

      <div className="space-y-4">
        {staffSummary.map((item) => (
          <div key={item.role} className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <UserRound size={17} />
              {item.role}
            </div>
            <span className="font-semibold text-gray-800">{item.count}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

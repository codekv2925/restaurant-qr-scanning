
import { CalendarDays, Users } from "lucide-react";
import Card from "../ui/card/Card";
import StatusBadge from "../ui/badge/StatusBadge";
import { reservations } from "../../data/dashboardData";

export default function Reservations() {
  return (
    <Card className="min-w-0 shadow-md rounded-xl">
      <div className="mb-5 flex items-center gap-2">
        <CalendarDays className="text-[var(--color-secondary)]" size={22} />
        <div>
          <h2 className="font-bold text-[var(--color-heading)]">Reservations</h2>
          <p className="mt-1 text-sm text-gray-400">Upcoming reservations</p>
        </div>
      </div>

      <div className="space-y-4">
        {reservations.map((reservation, index) => (
          <div key={`${reservation.customer}-${index}`} className="rounded-xl border border-gray-100 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold text-gray-800">{reservation.customer}</p>
              <StatusBadge status={reservation.status} />
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <Users size={14} />
                {reservation.guests} Guests
              </span>
              <span>{reservation.table}</span>
              <span>{reservation.time}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}


import { Search, SlidersHorizontal } from "lucide-react";

export default function RestaurantListFilters({
  search,
  setSearch,
  type,
  setType,
  status,
  setStatus,
}) {
  return (
    <div className="mb-6 grid grid-cols-1 gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 sm:grid-cols-2 xl:grid-cols-4">

      {/* Search */}
      <div className="relative sm:col-span-2 xl:col-span-2">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search restaurant name, city..."
          className="h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] pl-10 pr-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color)]/10"
        />
      </div>

      {/* Restaurant Type */}
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="h-11 rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] px-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--primary-color)]"
      >
        <option value="">All Restaurant Types</option>
        <option value="Fine Dining">Fine Dining</option>
        <option value="Casual Dining">Casual Dining</option>
        <option value="Fast Food">Fast Food</option>
        <option value="Cafe">Cafe</option>
        <option value="Cloud Kitchen">Cloud Kitchen</option>
        <option value="Food Truck">Food Truck</option>
        <option value="Bakery">Bakery</option>
        <option value="Bar & Lounge">Bar & Lounge</option>
      </select>

      {/* Status */}
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="h-11 rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] px-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--primary-color)]"
      >
        <option value="">All Status</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

    </div>
  );
}

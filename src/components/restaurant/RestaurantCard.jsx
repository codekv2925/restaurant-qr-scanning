
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Utensils,
  Pencil,
  Eye,
  MoreVertical,
} from "lucide-react";

export default function RestaurantCard({ restaurant }) {
  const isActive = restaurant.status === "Active";

  return (
    <div className="group overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-[var(--card-shadow)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Cover / Logo */}
      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-[var(--body-bg)]">

        {restaurant.cover_image ? (
          <img
            src={restaurant.cover_image}
            alt={restaurant.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--primary-color)] to-[var(--secondary-color)]">
            <Utensils size={48} className="text-white/80" />
          </div>
        )}

        {/* Status */}
        <span
          className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
            isActive
              ? "bg-[var(--success-bg)] text-[var(--success-color)]"
              : "bg-[var(--danger-bg)] text-[var(--danger-color)]"
          }`}
        >
          {restaurant.status}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">

        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--body-bg)]">
            {restaurant.logo ? (
              <img
                src={restaurant.logo}
                alt={`${restaurant.name} logo`}
                className="h-full w-full object-contain"
              />
            ) : (
              <Utensils size={25} className="text-[var(--primary-color)]" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-bold text-[var(--text-primary)]">
              {restaurant.name}
            </h3>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {restaurant.type}
            </p>
          </div>

          <button
            type="button"
            title="More options"
            className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--body-bg)]"
          >
            <MoreVertical size={19} />
          </button>
        </div>

        {/* Details */}
        <div className="space-y-3 border-t border-[var(--border-color)] pt-4">

          <div className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
            <Utensils size={16} className="mt-0.5 shrink-0" />
            <span className="line-clamp-1">
              {restaurant.cuisine}
            </span>
          </div>

          <div className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
            <MapPin size={16} className="mt-0.5 shrink-0" />
            <span className="line-clamp-1">
              {restaurant.city}, {restaurant.state}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <Phone size={16} className="shrink-0" />
            <span>{restaurant.phone}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <Mail size={16} className="shrink-0" />
            <span className="truncate">{restaurant.email}</span>
          </div>

        </div>

        {/* Actions */}
        <div
            className="mt-5 flex gap-2 border-t pt-4"
            style={{ borderColor: "var(--border-color)" }}
          >
            {/* View Button */}
            <Link
              to={`/restaurants/${restaurant.id}`}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition"
              style={{
                backgroundColor: "var(--color-info-bg)",
                color: "var(--color-info)",
              }}
            >
              <Eye size={16} />
              View
            </Link>

            {/* Edit Button */}
            <Link
              to={`/restaurants/${restaurant.id}/edit`}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition"
              style={{
                backgroundColor: "var(--color-warning-bg)",
                color: "var(--color-warning)",
              }}
            >
              <Pencil size={16} />
              Edit
            </Link>
          </div>
      </div>
    </div>
  );
}

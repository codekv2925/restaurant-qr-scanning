
import { Plus, Store } from "lucide-react";
import { Link } from "react-router-dom";

export default function PageHeader({
  title,
  description,
  icon: Icon = Store,
  action = false,
  actionLabel = "Add New",
  actionLink = "#",
  actionIcon: ActionIcon = Plus,
  actionVariant = "primary",
  children,
}) {
  const actionStyles = {
    primary: {
      backgroundColor: "var(--primary-color)",
      color: "#ffffff",
    },
    success: {
      backgroundColor: "var(--color-success-bg)",
      color: "var(--color-success)",
    },
    info: {
      backgroundColor: "var(--color-info-bg)",
      color: "var(--color-info)",
    },
    warning: {
      backgroundColor: "var(--color-warning-bg)",
      color: "var(--color-warning)",
    },
  };

  return (
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <div className="flex items-center gap-2">
          {Icon && (
            <Icon
              size={23}
              style={{ color: "var(--primary-color)" }}
            />
          )}

          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            {title}
          </h1>
        </div>

        {description && (
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {description}
          </p>
        )}

        {children}
      </div>

      {action && (
        <Link
          to={actionLink}
          className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold shadow-sm transition hover:opacity-90"
          style={actionStyles[actionVariant] || actionStyles.primary}
        >
          {ActionIcon && <ActionIcon size={19} />}
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

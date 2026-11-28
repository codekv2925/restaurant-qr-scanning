
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  LogOut,
  UtensilsCrossed,
} from "lucide-react";
import { navigation } from "../../data/navigation";

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const [collapsed, setCollapsed] = useState(false);

  const sidebarWidth = collapsed ? "w-[76px]" : "w-[260px]";

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex flex-col
          bg-[var(--color-sidebar)] text-white
          transition-all duration-300
          ${sidebarWidth}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="flex h-[72px] items-center justify-between border-b border-white/10 px-5">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[var(--color-primary)]">
                <UtensilsCrossed size={21} />
              </div>
              <div>
                <h2 className="text-lg font-bold">RestroFlow</h2>
                <p className="text-[10px] text-white/60">Restaurant Management</p>
              </div>
            </div>
          )}

          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden rounded-lg p-2 text-[var(--color-primary)] hover:bg-white lg:block"
          >
            {collapsed ? <ChevronRight size={19} /> : <ChevronLeft size={19} />}
          </button>
        </div>

        {/* Restaurant Info */}
        {!collapsed && (
          <div className="mx-4 mt-5 rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-[10px] uppercase tracking-wider text-white/50">
              Current Restaurant
            </p>
            <p className="mt-1 truncate text-sm font-semibold">
              The Food Junction
            </p>
            <p className="mt-1 text-xs text-white/50">Gurugram, India</p>
          </div>
        )}

        {/* Navigation */}
        <nav className="mt-5 flex-1 space-y-6 overflow-y-auto px-3 pb-4">
          {navigation.map((group) => (
            <div key={group.title}>
              {!collapsed && (
                <p className="mb-2 px-3 text-[10px] font-bold tracking-widest text-white/40">
                  {group.title}
                </p>
              )}

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      title={collapsed ? item.label : ""}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                          isActive
                            ? "bg-white text-[var(--color-primary)] font-semibold shadow-sm"
                            : "text-[var(--color-primary)] hover:bg-white"
                        } ${collapsed ? "justify-center" : ""}`
                      }
                    >
                      <Icon size={19} className="shrink-0" />
                      {!collapsed && <span>{item.label}</span>}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom */}
        <div className="border-t border-white/10 p-3">
          <button
            onClick={() => {
              if (window.confirm("Are you sure you want to logout?")) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.href = "/login";
              }
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/75 hover:bg-red-500/20 hover:text-white ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <LogOut size={19} />
            {!collapsed && "Logout"}
          </button>
        </div>
      </aside>
    </>
  );
}

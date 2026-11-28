
import { useState } from "react";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";

export default function Header({ onMenuClick }) {
  const [profileOpen, setProfileOpen] = useState(false);

  // Temporary user data; replace with API response later.
  const user = {
    name: "Vishal Sharma",
    role: "Restaurant Owner",
    initials: "VS",
  };

  return (
    <header className="sticky top-0 z-30 flex h-[var(--header-height)] items-center justify-between border-b border-[var(--color-border)] bg-white px-4 sm:px-6">

      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex">
          <span>Pages</span>
          <span>/</span>
          <span className="font-semibold text-[var(--color-heading)]">
            Dashboard
          </span>
        </div>

        <h1 className="text-base font-bold text-[var(--color-heading)] sm:hidden">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">

        {/* Search */}
        <div className="hidden items-center gap-2 rounded-xl border border-[var(--color-border)] bg-slate-50 px-3 py-2 md:flex">
          <Search size={17} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-40 bg-transparent text-sm outline-none placeholder:text-slate-400 lg:w-52"
          />
          <kbd className="rounded border border-slate-200 bg-white px-1.5 text-[10px] text-slate-400">
            /
          </kbd>
        </div>

        {/* Notifications */}
        <button className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100">
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-slate-50"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-secondary-light)] text-sm font-bold text-[var(--color-secondary)]">
              {user.initials}
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-slate-800">{user.name}</p>
              <p className="text-xs text-slate-400">{user.role}</p>
            </div>

            <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-14 w-52 rounded-xl border border-slate-100 bg-white p-2 shadow-xl">
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50">
                <User size={17} /> My Profile
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50">
                <Settings size={17} /> Account Settings
              </button>
              <hr className="my-1 border-slate-100" />
              <button
                onClick={() => {
                  if (window.confirm("Are you sure you want to logout?")) {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    window.location.href = "/login";
                  }
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={17} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

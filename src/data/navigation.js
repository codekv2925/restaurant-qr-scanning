
import {
  LayoutDashboard,
  ShoppingBag,
  Utensils,
  ChefHat,
  Table2,
  Users,
  UserRound,
  CalendarDays,
  Package,
  ChartNoAxesCombined,
  Wallet,
  Settings,
  Receipt,
  Tags,
  Building2,
  ClipboardList,
  Truck,
} from "lucide-react";

export const navigation = [
  {
    title: "MAIN MENU",
    items: [
      { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { label: "Orders", path: "/orders", icon: ShoppingBag },
      { label: "Tables", path: "/tables", icon: Table2 },
      { label: "Reservations", path: "/reservations", icon: CalendarDays },
    ],
  },
  {
    title: "RESTAURANT",
    items: [
      { label: "Menu Management", path: "/menu", icon: Utensils },
      { label: "Categories", path: "/categories", icon: Tags },
      { label: "Kitchen / KOT", path: "/kitchen", icon: ChefHat },
      { label: "Inventory", path: "/inventory", icon: Package },
      { label: "Suppliers", path: "/suppliers", icon: Truck },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { label: "Staff Management", path: "/staff", icon: Users },
      { label: "Customers", path: "/customers", icon: UserRound },
      { label: "Billing", path: "/billing", icon: Receipt },
      { label: "Expenses", path: "/expenses", icon: Wallet },
      { label: "Reports & Analytics", path: "/reports", icon: ChartNoAxesCombined },
    ],
  },
  {
    title: "CONFIGURATION",
    items: [
      { label: "Restaurants", path: "/restaurants", icon: Building2 },
      { label: "Settings", path: "/settings", icon: Settings },
    ],
  },
];

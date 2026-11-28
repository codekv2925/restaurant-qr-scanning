
import {
  IndianRupee,
  ShoppingBag,
  Users,
  TrendingUp,
} from "lucide-react";

export const dashboardStats = [
  {
    title: "Total Revenue",
    value: "₹45,850",
    change: "+12.5%",
    subtitle: "vs last week",
    icon: IndianRupee,
    positive: true,
  },
  {
    title: "Total Orders",
    value: "156",
    change: "+8.2%",
    subtitle: "vs last week",
    icon: ShoppingBag,
    positive: true,
  },
  {
    title: "Active Tables",
    value: "18 / 25",
    change: "72%",
    subtitle: "occupancy",
    icon: Users,
    positive: true,
  },
  {
    title: "Average Order",
    value: "₹294",
    change: "-2.4%",
    subtitle: "vs last week",
    icon: TrendingUp,
    positive: false,
  },
];

export const weeklySales = [
  { day: "Mon", sales: 4200 },
  { day: "Tue", sales: 5800 },
  { day: "Wed", sales: 4900 },
  { day: "Thu", sales: 7200 },
  { day: "Fri", sales: 6500 },
  { day: "Sat", sales: 8900 },
  { day: "Sun", sales: 8350 },
];

export const orderSummary = [
  { status: "Completed", count: 85, color: "bg-green-500" },
  { status: "Preparing", count: 32, color: "bg-orange-500" },
  { status: "Pending", count: 24, color: "bg-yellow-500" },
  { status: "Cancelled", count: 15, color: "bg-red-500" },
];

export const recentOrders = [
  {
    id: "#ORD-1001",
    customer: "Rahul Sharma",
    items: "2 Items",
    amount: "₹650",
    type: "Dine In",
    status: "Completed",
    time: "10:30 AM",
  },
  {
    id: "#ORD-1002",
    customer: "Priya Verma",
    items: "3 Items",
    amount: "₹850",
    type: "Takeaway",
    status: "Preparing",
    time: "10:45 AM",
  },
  {
    id: "#ORD-1003",
    customer: "Amit Kumar",
    items: "1 Item",
    amount: "₹250",
    type: "Delivery",
    status: "Pending",
    time: "11:00 AM",
  },
  {
    id: "#ORD-1004",
    customer: "Neha Singh",
    items: "4 Items",
    amount: "₹1,200",
    type: "Dine In",
    status: "Completed",
    time: "11:15 AM",
  },
  {
    id: "#ORD-1005",
    customer: "Rohit Gupta",
    items: "2 Items",
    amount: "₹450",
    type: "Delivery",
    status: "Cancelled",
    time: "11:30 AM",
  },
];

export const kitchenOrders = [
  {
    id: "#KOT-201",
    table: "Table 04",
    items: "Paneer Tikka, Butter Naan",
    time: "5 min ago",
    status: "Preparing",
  },
  {
    id: "#KOT-202",
    table: "Table 08",
    items: "Veg Biryani, Raita",
    time: "8 min ago",
    status: "Pending",
  },
  {
    id: "#KOT-203",
    table: "Takeaway",
    items: "Masala Dosa",
    time: "12 min ago",
    status: "Ready",
  },
];

export const tables = [
  { number: 1, status: "Available" },
  { number: 2, status: "Occupied" },
  { number: 3, status: "Available" },
  { number: 4, status: "Reserved" },
  { number: 5, status: "Occupied" },
  { number: 6, status: "Available" },
  { number: 7, status: "Occupied" },
  { number: 8, status: "Available" },
  { number: 9, status: "Reserved" },
  { number: 10, status: "Occupied" },
  { number: 11, status: "Available" },
  { number: 12, status: "Occupied" },
];

export const popularItems = [
  {
    name: "Paneer Butter Masala",
    category: "Main Course",
    orders: 85,
    revenue: "₹21,250",
  },
  {
    name: "Veg Biryani",
    category: "Rice",
    orders: 72,
    revenue: "₹14,400",
  },
  {
    name: "Masala Dosa",
    category: "South Indian",
    orders: 65,
    revenue: "₹9,750",
  },
  {
    name: "Butter Naan",
    category: "Breads",
    orders: 58,
    revenue: "₹5,800",
  },
];

export const reservations = [
  {
    customer: "Ankit Verma",
    guests: 4,
    table: "Table 05",
    time: "12:30 PM",
    status: "Confirmed",
  },
  {
    customer: "Sneha Kapoor",
    guests: 2,
    table: "Table 09",
    time: "01:00 PM",
    status: "Pending",
  },
  {
    customer: "Karan Mehta",
    guests: 6,
    table: "Table 12",
    time: "01:30 PM",
    status: "Confirmed",
  },
];

export const inventoryAlerts = [
  {
    name: "Paneer",
    stock: "2 kg",
    minimum: "5 kg",
    status: "Critical",
  },
  {
    name: "Cooking Oil",
    stock: "8 L",
    minimum: "10 L",
    status: "Low Stock",
  },
  {
    name: "Tomatoes",
    stock: "3 kg",
    minimum: "8 kg",
    status: "Critical",
  },
];

export const staffSummary = [
  { role: "Service Staff", count: 8 },
  { role: "Kitchen Staff", count: 6 },
  { role: "Managers", count: 2 },
];

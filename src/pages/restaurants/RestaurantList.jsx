
import { useMemo, useState } from "react";
import RestaurantCard from "../../components/restaurant/RestaurantCard";
import PageHeader from "../../components/common/PageHeader";
import RestaurantListFilters from "../../components/restaurant/RestaurantListFilters";
import { Store } from "lucide-react";

// Temporary data - replace with API response
const restaurantData = [
  {
    id: 1,
    name: "Royal Kitchen",
    type: "Fine Dining",
    cuisine: "North Indian, Mughlai",
    city: "Gurugram",
    state: "Haryana",
    phone: "9876543210",
    email: "royal@example.com",
    status: "Active",
    logo: "",
    cover_image: "",
  },
  {
    id: 2,
    name: "The Food Hub",
    type: "Fast Food",
    cuisine: "Chinese, Continental",
    city: "Delhi",
    state: "Delhi",
    phone: "9876543211",
    email: "foodhub@example.com",
    status: "Active",
    logo: "",
    cover_image: "",
  },
  {
    id: 3,
    name: "Coffee Corner",
    type: "Cafe",
    cuisine: "Italian, Continental",
    city: "Noida",
    state: "Uttar Pradesh",
    phone: "9876543212",
    email: "coffee@example.com",
    status: "Inactive",
    logo: "",
    cover_image: "",
  },
];

export default function RestaurantList() {
  const [restaurants] = useState(restaurantData);

  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesSearch =
        restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
        restaurant.city.toLowerCase().includes(search.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        !type || restaurant.type === type;

      const matchesStatus =
        !status || restaurant.status === status;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [restaurants, search, type, status]);

  return (
    <div className="min-h-screen bg-[var(--body-bg)] p-4 sm:p-6 lg:p-8">

      <div className="mx-auto w-full max-w-[1600px]">

        {/* Page Header */}
        <PageHeader
          title="My Restaurants"
          description="Manage and monitor all your restaurants."
          icon={Store}
          action
          actionLabel="Add Restaurant"
          actionLink="/restaurants/create"
          actionVariant="success"
        />

        {/* Filters */}
        <RestaurantListFilters
          search={search}
          setSearch={setSearch}
          type={type}
          setType={setType}
          status={status}
          setStatus={setStatus}
        />

        {/* Restaurant Cards */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">

            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
              />
            ))}

          </div>
        ) : (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-color)] bg-[var(--card-bg)] px-5 text-center">

            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--body-bg)]">
              <Store
                size={30}
                className="text-[var(--text-muted)]"
              />
            </div>

            <h3 className="text-lg font-bold text-[var(--text-primary)]">
              No Restaurants Found
            </h3>

            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              No restaurants match your search or filter.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setType("");
                setStatus("");
              }}
              className="mt-4 text-sm font-semibold text-[var(--primary-color)] hover:underline"
            >
              Clear Filters
            </button>

          </div>
        )}

      </div>
    </div>
  );
}

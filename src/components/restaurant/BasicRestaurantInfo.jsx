import { Building2, Mail, Phone, Utensils } from "lucide-react";

import Input from "../ui/input/Input";
import Select from "../ui/select/Select";
import RestaurantImageUpload from "./RestaurantImageUpload";

const restaurantTypeOptions = [
  { label: "Fine Dining", value: "Fine Dining" },
  { label: "Casual Dining", value: "Casual Dining" },
  { label: "Fast Food", value: "Fast Food" },
  { label: "Cafe", value: "Cafe" },
  { label: "Cloud Kitchen", value: "Cloud Kitchen" },
  { label: "Food Truck", value: "Food Truck" },
  { label: "Bakery", value: "Bakery" },
  { label: "Bar & Lounge", value: "Bar & Lounge" },
];

const cuisineOptions = [
  { label: "North Indian", value: "North Indian" },
  { label: "South Indian", value: "South Indian" },
  { label: "Chinese", value: "Chinese" },
  { label: "Italian", value: "Italian" },
  { label: "Mexican", value: "Mexican" },
  { label: "Continental", value: "Continental" },
  { label: "Multi-Cuisine", value: "Multi-Cuisine" },
];

export default function BasicRestaurantInfo({
  formData,
  updateField,
  errors = {},
}) {
  return (
    <section className="overflow-hidden rounded-2xl border
      border-[var(--border-color)] bg-[var(--card-bg)] shadow-sm">

      {/* Section Header */}
      <div className="flex items-center gap-3 border-b
        border-[var(--border-color)] bg-[var(--input-bg)]/60 p-5 sm:px-7">

        <div className="flex h-10 w-10 items-center justify-center
          rounded-xl bg-[var(--primary-light)]
          text-[var(--primary-color)]">
          <Building2 size={21} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Basic Restaurant Information
          </h2>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Enter your restaurant's basic details.
          </p>
        </div>
      </div>

      {/* Fields */}
      <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-2">

        {/* Restaurant Name */}
        <Input
          label="Restaurant Name"
          name="restaurant_name"
          icon={Building2}
          placeholder="Enter restaurant name"
          value={formData.restaurant_name}
          onChange={(e) => updateField("restaurant_name", e.target.value)}
          required
          error={errors.restaurant_name}
        />

        {/* Restaurant Type */}
        <Select
          label="Restaurant Type"
          name="restaurant_type"
          placeholder="Select restaurant type"
          options={restaurantTypeOptions}
          value={formData.restaurant_type}
          onChange={(e) => updateField("restaurant_type", e.target.value)}
          required
          error={errors.restaurant_type}
        />

        <Select
          label="Cuisine Type"
          name="cuisine_type"
          options={cuisineOptions}
          value={formData.cuisine_type}
          onChange={(selected) => updateField("cuisine_type", selected)}
          multiple
          required
          error={errors.cuisine_type}
        />

        {/* Restaurant Email */}
        <Input
          label="Restaurant Email"
          name="restaurant_email"
          type="email"
          icon={Mail}
          placeholder="restaurant@example.com"
          value={formData.restaurant_email}
          onChange={(e) => updateField("restaurant_email", e.target.value)}
          required
          error={errors.restaurant_email}
        />

        {/* Contact Number */}
        <Input
          label="Contact Number"
          name="contact_number"
          type="tel"
          icon={Phone}
          placeholder="Enter 10-digit contact number"
          value={formData.contact_number}
          onChange={(e) =>
            updateField(
              "contact_number",
              e.target.value.replace(/\D/g, "").slice(0, 10)
            )
          }
          maxLength={10}
          required
          error={errors.contact_number}
        />

        {/* Restaurant Logo */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold
            text-[var(--text-primary)]">
            Restaurant Logo
          </label>

          <RestaurantImageUpload
            value={formData.restaurant_logo}
            onChange={(file) => updateField("restaurant_logo", file)}
          />

          <p className="text-xs text-[var(--text-muted)]">
            Upload PNG, JPG or WEBP image.
          </p>
        </div>
      </div>
    </section>
  );
}
import {
  MapPin,
  Globe,
  Map,
  Building2,
  Hash,
} from "lucide-react";

import Input from "../ui/input/Input";
import Select from "../ui/select/Select";

const countryOptions = [
  { label: "India", value: "India" },
];

export default function RestaurantAddress({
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
          <MapPin size={21} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Restaurant Address & Location
          </h2>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Enter the complete address and location of your restaurant.
          </p>
        </div>
      </div>

      {/* Address Fields */}
      <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-2">

        {/* Address Line 1 */}
        <div className="lg:col-span-2">
          <Input
            label="Address Line 1"
            name="address_line_1"
            icon={MapPin}
            placeholder="Building number, street name"
            value={formData.address_line_1}
            onChange={(e) =>
              updateField("address_line_1", e.target.value)
            }
            required
            error={errors.address_line_1}
          />
        </div>

        {/* Address Line 2 */}
        <div className="lg:col-span-2">
          <Input
            label="Address Line 2"
            name="address_line_2"
            icon={MapPin}
            placeholder="Area, landmark, locality (optional)"
            value={formData.address_line_2}
            onChange={(e) =>
              updateField("address_line_2", e.target.value)
            }
          />
        </div>

        {/* Country */}
        <Select
          label="Country"
          name="country"
          options={countryOptions}
          value={formData.country}
          onChange={(e) => updateField("country", e.target.value)}
          required
          error={errors.country}
        />

        {/* State */}
        <Input
          label="State"
          name="state"
          icon={Globe}
          placeholder="Enter state"
          value={formData.state}
          onChange={(e) => updateField("state", e.target.value)}
          required
          error={errors.state}
        />

        {/* City */}
        <Input
          label="City"
          name="city"
          icon={Building2}
          placeholder="Enter city"
          value={formData.city}
          onChange={(e) => updateField("city", e.target.value)}
          required
          error={errors.city}
        />

        {/* PIN Code */}
        <Input
          label="PIN Code"
          name="pin_code"
          icon={Hash}
          placeholder="Enter 6-digit PIN code"
          value={formData.pin_code}
          onChange={(e) =>
            updateField(
              "pin_code",
              e.target.value.replace(/\D/g, "").slice(0, 6)
            )
          }
          maxLength={6}
          required
          error={errors.pin_code}
        />
      </div>
    </section>
  );
}
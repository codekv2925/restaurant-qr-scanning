import { Store } from "lucide-react";
import { useParams } from "react-router-dom";
import PageHeader from "../../components/common/PageHeader";
import RestaurantForm from "../../components/restaurant/RestaurantForm";

export default function EditRestaurant() {
  const { id } = useParams();

  // Replace this sample data with restaurant details fetched using the API.
  const restaurant = {
    id,
    restaurant_name: "The Food Corner",
    restaurant_type: "Casual Dining",
    cuisine_type: ["North Indian", "Chinese"],
    restaurant_email: "food@example.com",
    contact_number: "9876543210",
    address_line_1: "MG Road",
    address_line_2: "",
    country: "India",
    state: "Haryana",
    city: "Gurugram",
    pin_code: "122001",
  };

  const handleUpdate = async (formData) => {
    console.log("Updated Restaurant:", formData);
    // Call your update restaurant API here
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit Restaurant"
        description="Update your restaurant information and address."
        icon={Store}
      />

      <RestaurantForm
        initialData={restaurant}
        onSubmit={handleUpdate}
      />
    </div>
  );
}
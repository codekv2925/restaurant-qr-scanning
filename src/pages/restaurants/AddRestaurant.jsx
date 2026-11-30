import { Store, ArrowLeft } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import RestaurantForm from "../../components/restaurant/RestaurantForm";

export default function AddRestaurant() {
  const handleSave = async (formData) => {
    console.log("Restaurant Data:", formData);
    // Call your create restaurant API here
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Add Restaurant"
        description="Register a new restaurant and manage its information."
        icon={Store}
        action
        actionLabel="Back to Restaurants"
        actionLink="/restaurants"
        actionIcon={ArrowLeft}
        actionVariant="info"
      />

      <RestaurantForm onSubmit={handleSave} />
    </div>
  );
}
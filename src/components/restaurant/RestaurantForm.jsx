
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardList,
  MapPin,
  Save,
  Store,
} from "lucide-react";
import { Link } from "react-router-dom";

import BasicRestaurantInfo from "./BasicRestaurantInfo";
import RestaurantAddress from "./RestaurantAddress";

const initialFormData = {
  restaurant_name: "",
  restaurant_type: "",
  cuisine_type: [],
  restaurant_email: "",
  contact_number: "",
  restaurant_logo: null,

  address_line_1: "",
  address_line_2: "",
  country: "India",
  state: "",
  city: "",
  pin_code: "",
};

const steps = [
  {
    id: 1,
    title: "Basic Information",
    description: "Restaurant details",
    icon: ClipboardList,
  },
  {
    id: 2,
    title: "Address & Location",
    description: "Restaurant address",
    icon: MapPin,
  },
];

export default function RestaurantForm({
  initialData = null,
  onSubmit,
  loading = false,
}) {
  const isEdit = Boolean(initialData?.id);

  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    ...initialFormData,
    ...initialData,
    cuisine_type: initialData?.cuisine_type || [],
  });

  const [errors, setErrors] = useState({});

  // Populate form when editing a restaurant
  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialFormData,
        ...initialData,
        cuisine_type: initialData.cuisine_type || [],
      });
    }
  }, [initialData]);

  // Update form fields
  const updateField = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Validate current step
  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      const requiredFields = [
        "restaurant_name",
        "restaurant_type",
        "restaurant_email",
        "contact_number",
      ];

      requiredFields.forEach((field) => {
        if (!String(formData[field] || "").trim()) {
          newErrors[field] = "This field is required.";
        }
      });

      if (!formData.cuisine_type?.length) {
        newErrors.cuisine_type = "Please select at least one cuisine.";
      }

      if (
        formData.restaurant_email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.restaurant_email)
      ) {
        newErrors.restaurant_email = "Enter a valid email address.";
      }

      if (
        formData.contact_number &&
        !/^\d{10}$/.test(formData.contact_number)
      ) {
        newErrors.contact_number = "Enter a valid 10-digit mobile number.";
      }
    }

    if (step === 2) {
      const requiredFields = [
        "address_line_1",
        "country",
        "state",
        "city",
        "pin_code",
      ];

      requiredFields.forEach((field) => {
        if (!String(formData[field] || "").trim()) {
          newErrors[field] = "This field is required.";
        }
      });

      if (
        formData.pin_code &&
        !/^\d{6}$/.test(formData.pin_code)
      ) {
        newErrors.pin_code = "Enter a valid 6-digit PIN code.";
      }
    }

    setErrors((prev) => ({
      ...prev,
      ...newErrors,
    }));

    return Object.keys(newErrors).length === 0;
  };

  // Go to next step
  const handleNext = () => {
    if (!validateStep(1)) {
      return;
    }

    setCurrentStep(2);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Go to previous step
  const handlePrevious = () => {
    setCurrentStep(1);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Final submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateStep(2)) {
      return;
    }

    onSubmit?.(formData);
  };

  return (
    <div className="space-y-6">

      {/* Main Form Card */}
      <div className="overflow-hidden rounded-2xl
        border border-[var(--border-color)]
        bg-[var(--card-bg)] shadow-sm">

        {/* Step Progress Header */}
        <div className="border-b border-[var(--border-color)]
          bg-[var(--input-bg)]/60 px-5 py-6 sm:px-7">

          <div className="flex items-center">

            {steps.map((step, index) => {
              const Icon = step.icon;

              const active = currentStep === step.id;
              const completed = currentStep > step.id;

              return (
                <div
                  key={step.id}
                  className="flex min-w-0 flex-1 items-center"
                >

                  {/* Step Details */}
                  <div className="flex items-center gap-3">

                    <div
                      className={`flex h-10 w-10 shrink-0 items-center
                      justify-center rounded-full border-2 transition-all
                      duration-300 ${
                        active || completed
                          ? "border-[var(--primary-color)] bg-[var(--primary-color)] text-emerald-600"
                          : "border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--text-muted)]"
                      }`}
                    >
                      {completed ? (
                        <Check size={19} />
                      ) : (
                        <Icon size={18} />
                      )}
                    </div>

                    <div className="min-w-0">

                      <p
                        className={`truncate text-xs font-semibold sm:text-sm ${
                          active || completed
                            ? "text-[var(--text-primary)]"
                            : "text-[var(--text-muted)]"
                        }`}
                      >
                        {step.title}
                      </p>

                      <p className="hidden text-xs text-[var(--text-muted)] sm:block">
                        {step.description}
                      </p>

                    </div>

                  </div>

                  {/* Progress Line */}
                  {index !== steps.length - 1 && (
                    <div className="mx-3 h-1 flex-1 overflow-hidden
                      rounded-full bg-[var(--border-color)] sm:mx-6">

                      <div
                        className={`h-full rounded-full
                        transition-all duration-500 ${
                          completed
                            ? "w-full bg-[var(--primary-color)]"
                            : "w-0"
                        }`}
                      />

                    </div>
                  )}

                </div>
              );
            })}

          </div>

          {/* Mobile Step Indicator */}
          <div className="mt-4 flex items-center justify-between sm:hidden">
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              Step {currentStep} of 2
            </p>

            <p className="text-xs font-semibold text-[var(--primary-color)]">
              {currentStep === 1 ? "50% Completed" : "100% Completed"}
            </p>
          </div>

          <div className="mt-3 h-1 overflow-hidden rounded-full
            bg-[var(--border-color)] sm:hidden">
            <div
              className="h-full rounded-full bg-[var(--primary-color)]
              transition-all duration-500"
              style={{ width: `${currentStep * 50}%` }}
            />
          </div>

        </div>

        {/* Form Content */}
        <form
          noValidate
          onSubmit={handleSubmit}
        >

          <div className="p-5 sm:p-7 lg:p-8">

            {currentStep === 1 && (
              <BasicRestaurantInfo
                formData={formData}
                updateField={updateField}
                errors={errors}
              />
            )}

            {currentStep === 2 && (
              <RestaurantAddress
                formData={formData}
                updateField={updateField}
                errors={errors}
              />
            )}

          </div>

          {/* Form Footer */}
          <div className="flex flex-col-reverse gap-3
            border-t border-[var(--border-color)]
            bg-[var(--input-bg)]/60 p-5
            sm:flex-row sm:items-center sm:justify-between sm:px-7">

            {/* Previous Button */}
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentStep === 1 || loading}
              className="
                inline-flex min-h-[46px] items-center justify-center gap-2
                rounded-xl border-2 border-slate-300
                bg-white px-6 py-3
                text-sm font-semibold text-slate-700
                shadow-sm transition-all duration-200
                hover:border-slate-400 hover:bg-slate-100
                hover:text-slate-900
                active:scale-95
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >
              <ArrowLeft size={17} />
              Previous
            </button>

            {/* Next / Submit */}
            {currentStep === 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="
                  inline-flex min-h-[46px] items-center justify-center gap-2
                  rounded-xl border-2 border-[#123b5d]
                  bg-[#123b5d] px-7 py-3
                  text-sm font-semibold text-white
                  shadow-md transition-all duration-200
                  hover:border-[#0b2e49] hover:bg-[#0b2e49]
                  hover:shadow-lg
                  active:scale-95
                "
              >
                Next Step
                <ArrowRight size={17} />
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="
                  inline-flex min-h-[46px] items-center justify-center gap-2
                  rounded-xl border-2 border-[#123b5d]
                  bg-[#123b5d] px-7 py-3
                  text-sm font-semibold text-white
                  shadow-md transition-all duration-200
                  hover:border-[#0b2e49] hover:bg-[#0b2e49]
                  hover:shadow-lg
                  active:scale-95
                  disabled:cursor-not-allowed disabled:opacity-60
                "
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full
                      border-2 border-white/30 border-t-white" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    {isEdit ? "Update Restaurant" : "Create Restaurant"}
                    <Check size={17} />
                  </>
                )}
              </button>
            )}

          </div>

        </form>

      </div>

      {/* Footer Note */}
      <p className="text-center text-xs text-[var(--text-muted)]">
        All restaurant information can be updated later from restaurant settings.
      </p>

    </div>
  );
}

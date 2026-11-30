
import { useEffect, useState } from "react";
import { ImagePlus, Upload, X } from "lucide-react";

export default function RestaurantImageUpload({
  value,
  onChange,
  error,
  disabled = false,
}) {
  const [preview, setPreview] = useState(
    typeof value === "string" ? value : ""
  );

  useEffect(() => {
    if (typeof value === "string") {
      setPreview(value);
    } else if (!value) {
      setPreview("");
    }
  }, [value]);

  const handleChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload PNG, JPG or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size should not exceed 2MB.");
      e.target.value = "";
      return;
    }

    onChange?.(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    onChange?.(null);
    setPreview("");
  };

  return (
    <div className="w-full">

      {preview ? (
        /* Image Preview */
        <div className="relative flex min-h-[190px]
          items-center justify-center overflow-hidden
          rounded-xl border border-[var(--border-color)]
          bg-[var(--bg-input)] p-5">

          <img
            src={preview}
            alt="Restaurant logo preview"
            className="max-h-36 max-w-full rounded-lg
            object-contain"
          />

          <button
            type="button"
            onClick={removeImage}
            disabled={disabled}
            className="absolute right-3 top-3 flex h-8 w-8
            items-center justify-center rounded-full
            bg-red-500 text-white shadow-md
            transition hover:bg-red-600
            disabled:opacity-50"
            aria-label="Remove restaurant logo"
          >
            <X size={16} />
          </button>

          {!disabled && (
            <label className="absolute bottom-3 right-3
              flex cursor-pointer items-center gap-2
              rounded-lg bg-[var(--primary-color)]
              px-3 py-2 text-xs font-semibold text-white
              shadow-md transition hover:bg-[var(--primary-hover)]">

              <Upload size={14} />
              Change Logo

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleChange}
                className="hidden"
              />
            </label>
          )}
        </div>
      ) : (
        /* Upload Box */
        <label className={`flex min-h-[190px] w-full flex-col
          items-center justify-center rounded-xl border-2
          border-dashed p-5 text-center transition-all duration-200
          ${disabled
            ? "cursor-not-allowed opacity-50"
            : "cursor-pointer hover:border-[var(--primary-color)] hover:bg-[var(--primary-light)]"
          }
          ${error
            ? "border-[var(--text-danger)]"
            : "border-[var(--border-color)] bg-[var(--bg-input)]"
          }`}>

          <div className="mb-3 flex h-12 w-12 items-center
            justify-center rounded-xl bg-[var(--primary-light)]
            text-[var(--primary-color)] transition-transform
            group-hover:scale-105">
            <ImagePlus size={25} />
          </div>

          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Upload Restaurant Logo
          </p>

          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Click to browse your image
          </p>

          <span className="mt-3 rounded-lg bg-white px-3 py-1.5
            text-xs font-medium text-[var(--text-muted)]">
            PNG, JPG or WEBP · Max 2MB
          </span>

          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleChange}
            disabled={disabled}
            className="hidden"
          />
        </label>
      )}

      {error && (
        <p className="mt-1.5 text-xs font-medium
          text-[var(--text-danger)]">
          {error}
        </p>
      )}
    </div>
  );
}

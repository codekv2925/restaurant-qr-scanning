
import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  Search,
  X,
} from "lucide-react";

export default function Select({
  label,
  name,
  value,
  onChange,
  options = [],
  required = false,
  multiple = false,
  error,
  placeholder,
  disabled = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef(null);

  const selectedValues = Array.isArray(value) ? value : [];

  const selectedOptions = options.filter((option) =>
    selectedValues.includes(option.value)
  );

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(search.toLowerCase())
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleMultipleChange = (optionValue) => {
    const updatedValues = selectedValues.includes(optionValue)
      ? selectedValues.filter((item) => item !== optionValue)
      : [...selectedValues, optionValue];

    onChange?.(updatedValues);
  };

  const handleSingleChange = (event) => {
    onChange?.(event);
  };

  return (
    <div className="relative w-full space-y-2">

      {/* Label */}
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-semibold
          text-[var(--text-primary)]"
        >
          {label}

          {required && (
            <span className="ml-1 text-[var(--text-danger)]">*</span>
          )}
        </label>
      )}

      {/* Single Select */}
      {!multiple ? (
        <div className="relative">
          <select
            id={name}
            name={name}
            value={value ?? ""}
            onChange={handleSingleChange}
            required={required}
            disabled={disabled}
            className={`
              h-13 w-full appearance-none rounded-xl border
              bg-[var(--bg-input)] px-4 pr-11
              text-sm text-[var(--text-primary)]
              outline-none transition-all duration-200

              hover:border-[var(--border-focus)]
              focus:border-[var(--border-focus)]
              focus:bg-[var(--bg-surface)]
              focus:ring-2 focus:ring-[var(--ring-primary)]

              disabled:cursor-not-allowed
              disabled:opacity-50

              ${error
                ? "border-[var(--text-danger)] focus:ring-red-500/10"
                : "border-[var(--border-color)]"
              }
            `}
          >
            <option value="">
              {placeholder || `Select ${label}`}
            </option>

            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <ChevronDown
            size={18}
            className="pointer-events-none absolute right-4
            top-1/2 -translate-y-1/2
            text-[var(--text-muted)]"
          />
        </div>
      ) : (

        /* Custom Multi Select */
        <div ref={dropdownRef} className="relative">

          {/* Dropdown Trigger */}
          <button
            id={name}
            type="button"
            disabled={disabled}
            onClick={() => setIsOpen((prev) => !prev)}
            className={`
              flex min-h-[52px] w-full items-center justify-between
              gap-3 rounded-xl border bg-[var(--bg-input)]
              px-4 py-3 text-left text-sm outline-none
              transition-all duration-200

              hover:border-[var(--border-focus)]
              focus:border-[var(--border-focus)]
              focus:bg-[var(--bg-surface)]
              focus:ring-2 focus:ring-[var(--ring-primary)]

              disabled:cursor-not-allowed disabled:opacity-50

              ${error
                ? "border-[var(--text-danger)]"
                : "border-[var(--border-color)]"
              }
            `}
          >
            <span className={
              selectedOptions.length
                ? "font-medium text-[var(--text-primary)]"
                : "text-[var(--text-muted)]"
            }>
              {selectedOptions.length
                ? `${selectedOptions.length} ${label} selected`
                : placeholder || `Select ${label}`}
            </span>

            <ChevronDown
              size={18}
              className={`shrink-0 text-[var(--text-muted)]
              transition-transform duration-200
              ${isOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* Dropdown Panel */}
          {isOpen && (
            <div className="absolute left-0 top-full z-50 mt-2
              w-full overflow-hidden rounded-xl
              border border-[var(--border-color)]
              bg-[var(--bg-surface)] shadow-xl">

              {/* Search */}
              <div className="border-b border-[var(--border-color)] p-3">
                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2
                    -translate-y-1/2 text-[var(--text-muted)]"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search cuisines..."
                    className="h-10 w-full rounded-lg
                    border border-[var(--border-color)]
                    bg-[var(--bg-input)] pl-10 pr-3
                    text-sm text-[var(--text-primary)]
                    outline-none transition-all
                    focus:border-[var(--border-focus)]
                    focus:ring-2 focus:ring-[var(--ring-primary)]"
                  />
                </div>
              </div>

              {/* Options */}
              <div className="max-h-56 overflow-y-auto p-2">
                {filteredOptions.length > 0 ? (
                  filteredOptions.map((option) => {
                    const checked = selectedValues.includes(option.value);

                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleMultipleChange(option.value)}
                        className={`flex w-full items-center gap-3
                        rounded-lg px-3 py-2.5 text-left
                        transition-colors
                        ${checked
                          ? "bg-[var(--primary-light)] text-[var(--primary-color)]"
                          : "text-[var(--text-primary)] hover:bg-[var(--bg-input)]"
                        }`}
                      >
                        <span className={`flex h-5 w-5 shrink-0
                          items-center justify-center rounded-md border
                          transition-colors
                          ${checked
                            ? "border-[var(--primary-color)] bg-[var(--primary-color)] text-white"
                            : "border-[var(--border-color)] bg-white"
                          }`}
                        >
                          {checked && <Check size={13} />}
                        </span>

                        <span className="text-sm font-medium">
                          {option.label}
                        </span>
                      </button>
                    );
                  })
                ) : (
                  <p className="px-3 py-5 text-center text-sm
                    text-[var(--text-muted)]">
                    No cuisines found.
                  </p>
                )}
              </div>

              {/* Dropdown Footer */}
              <div className="flex items-center justify-between
                border-t border-[var(--border-color)]
                bg-[var(--bg-input)] px-3 py-2.5">

                <span className="text-xs text-[var(--text-secondary)]">
                  {selectedValues.length} selected
                </span>

                <button
                  type="button"
                  onClick={() => {
                    onChange?.([]);
                    setSearch("");
                  }}
                  className="text-xs font-semibold
                  text-[var(--primary-color)]
                  hover:underline"
                >
                  Clear all
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Selected Cuisine Tags */}
      {multiple && selectedOptions.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {selectedOptions.map((option) => (
            <span
              key={option.value}
              className="inline-flex items-center gap-1.5
              rounded-lg border border-[var(--border-color)]
              bg-[var(--primary-light)] px-2.5 py-1.5
              text-xs font-semibold
              text-[var(--primary-color)]"
            >
              {option.label}

              <button
                type="button"
                onClick={() => handleMultipleChange(option.value)}
                className="rounded-full transition-colors hover:text-red-600"
                aria-label={`Remove ${option.label}`}
              >
                <X size={13} />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="text-xs font-medium text-[var(--text-danger)]">
          {error}
        </p>
      )}
    </div>
  );
}

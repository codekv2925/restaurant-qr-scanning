
import { forwardRef } from "react";

const Input = forwardRef(({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  id,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  onRightIconClick,
  error,
  required = false,
  disabled = false,
  className = "",
  ...props
}, ref) => {

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id || name}
          className="block text-sm font-semibold text-[var(--text-primary)] mb-2"
        >
          {label}
          {required && <span className="text-[var(--text-danger)] ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {LeftIcon && (
          <LeftIcon
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />
        )}

        <input
          ref={ref}
          id={id || name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className={`
            w-full h-13
            ${LeftIcon ? "pl-12" : "pl-4"}
            ${RightIcon ? "pr-12" : "pr-4"}
            rounded-xl border
            bg-[var(--bg-input)]
            text-[var(--text-primary)]
            text-sm outline-none
            transition-all
            placeholder:text-[var(--text-muted)]
            focus:bg-[var(--bg-surface)]
            focus:border-[var(--border-focus)]
            focus:ring-4
            focus:ring-[var(--ring-primary)]
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error
              ? "border-[var(--text-danger)]"
              : "border-[var(--border-color)]"
            }
            ${className}
          `}
          {...props}
        />

        {RightIcon && (
          <button
            type="button"
            onClick={onRightIconClick}
            disabled={disabled}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <RightIcon size={19} />
          </button>
        )}
      </div>

      {error && (
        <p className="mt-1.5 text-xs text-[var(--text-danger)]">
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = "Input";

export default Input;

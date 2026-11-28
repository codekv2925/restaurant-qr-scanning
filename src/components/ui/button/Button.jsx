
const Button = ({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  className = "",
  ...props
}) => {

  const variants = {
    primary: `
      bg-[var(--color-primary)]
      hover:bg-[var(--color-primary-hover)]
      text-[var(--text-white)]
      shadow-[var(--shadow-button)]
    `,
    secondary: `
      bg-[var(--color-secondary)]
      hover:bg-[var(--color-secondary-hover)]
      text-[var(--text-white)]
    `,
    outline: `
      border border-[var(--border-color)]
      bg-[var(--bg-surface)]
      text-[var(--text-primary)]
      hover:bg-[var(--bg-muted)]
    `,
    danger: `
      bg-[var(--text-danger)]
      hover:opacity-90
      text-[var(--text-white)]
    `,
  };

  const sizes = {
    sm: "h-9 px-3 text-xs",
    md: "h-11 px-5 text-sm",
    lg: "h-13 px-6 text-base",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-xl font-semibold
        transition-all duration-200
        active:scale-[0.99]
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <>
          {LeftIcon && <LeftIcon size={18} />}
          {children}
          {RightIcon && <RightIcon size={18} />}
        </>
      )}
    </button>
  );
};

export default Button;

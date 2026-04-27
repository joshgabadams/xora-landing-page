// src/components/Button.jsx

export default function Button({
  variant = "primary",
  size = "medium",
  children,
  onClick,
  disabled = false,
  className = "",
}) {
  const baseStyles =
    "font-semibold rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-95";

  const sizeStyles = {
    small: "px-6 py-3 text-sm",
    medium: "px-8 py-4 text-base",
    large: "px-10 py-5 text-lg",
  };

  const variantStyles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg",
    secondary: "bg-white border-2 border-gray-900 text-gray-900 hover:bg-gray-100",
  };

  const disabledStyles = disabled
    ? "opacity-50 cursor-not-allowed active:scale-100"
    : "";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${disabledStyles} ${className}`}
    >
      {children}
    </button>
  );
}
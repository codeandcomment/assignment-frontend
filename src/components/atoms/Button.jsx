/**
 * Button atom: variants (primary, danger, ghost, outline, icon, tab, nav) and shapes.
 */
import { memo } from "react";

const base = "font-semibold transition-colors text-sm cursor-pointer";

const variants = {
  primary: `${base} bg-blue-600 text-white hover:bg-blue-700`,
  danger: `${base} bg-red-500 text-white hover:bg-red-600`,
  ghost: `${base} text-gray-600 hover:text-gray-900 hover:bg-gray-50`,
  outline: `${base} border border-gray-300 text-gray-600 hover:bg-gray-50`,
  icon: "p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer",
  iconSmall: "p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer",
  tab: `${base} px-4 py-2 rounded-lg`,
  nav: `${base} px-3 py-2 rounded-md font-medium`,
};

const shapes = {
  rounded: "rounded-lg",
  pill: "rounded-full",
};

const Button = memo(function Button({
  children,
  variant = "primary",
  shape = "rounded",
  active = false,
  className = "",
  ...props
}) {
  let classes = variants[variant] || variants.primary;

  if (variant === "tab") {
    classes += active
      ? " bg-blue-600 text-white"
      : " bg-gray-100 text-gray-600 hover:bg-gray-200";
  } else if (variant === "nav") {
    classes += active ? " text-blue-600" : " text-gray-600 hover:text-gray-900 hover:bg-gray-50";
  } else if (variant !== "icon" && variant !== "iconSmall") {
    classes += ` ${shapes[shape] || shapes.rounded}`;
  }

  return (
    <button className={`${classes} ${className}`} {...props}>
      {children}
    </button>
  );
});

export default Button;

/**
 * Text/date input with sm/md size presets and shared focus ring styling.
 */
import { memo } from "react";

const sizes = {
  sm: "px-2 py-1.5 text-xs",
  md: "px-3 py-2 text-sm",
};

const Input = memo(function Input({ size = "md", className = "", ...props }) {
  return (
    <input
      className={`w-full border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer ${sizes[size] || sizes.md} ${className}`}
      {...props}
    />
  );
});

export default Input;

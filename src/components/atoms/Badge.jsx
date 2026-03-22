/**
 * Small pill label for status/tags (success, danger, neutral, info variants).
 */
import { memo } from "react";

const variants = {
  success: "bg-green-50 text-green-700",
  danger: "bg-red-50 text-red-700",
  neutral: "bg-gray-100 text-gray-600",
  info: "bg-blue-50 text-blue-600 border border-blue-200",
};

const Badge = memo(function Badge({ children, variant = "neutral" }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant] || variants.neutral}`}
    >
      {children}
    </span>
  );
});

export default Badge;

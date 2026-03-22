/**
 * Multi-line text input (e.g. internal notes in modals).
 */
import { memo } from "react";

const Textarea = memo(function Textarea({ className = "", ...props }) {
  return (
    <textarea
      className={`w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y ${className}`}
      {...props}
    />
  );
});

export default Textarea;

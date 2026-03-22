/**
 * Checkbox input with optional indeterminate state (header “select all” rows).
 */
import { memo, useCallback } from "react";

const Checkbox = memo(function Checkbox({ indeterminate, className = "", ...props }) {
  const ref = useCallback(
    (el) => {
      if (el) el.indeterminate = !!indeterminate;
    },
    [indeterminate],
  );

  return (
    <input
      type="checkbox"
      ref={ref}
      className={`w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer ${className}`}
      {...props}
    />
  );
});

export default Checkbox;

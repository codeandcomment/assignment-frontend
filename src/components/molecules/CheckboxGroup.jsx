/**
 * Label + vertical list of checkboxes; `values` is an object keyed by option.key.
 */
import { memo, useCallback } from "react";
import Checkbox from "../atoms/Checkbox";

const CheckboxGroup = memo(function CheckboxGroup({ label, options, values, onChange }) {
  const handleChange = useCallback(
    (key, checked) => onChange({ ...values, [key]: checked }),
    [values, onChange],
  );

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-800 mb-2">{label}</label>
      <div className="space-y-2">
        {options.map((opt) => (
          <label key={opt.key} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <Checkbox
              checked={values[opt.key] || false}
              onChange={(e) => handleChange(opt.key, e.target.checked)}
            />
            {opt.label}
          </label>
        ))}
      </div>
    </div>
  );
});

export default CheckboxGroup;

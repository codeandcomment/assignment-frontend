/**
 * Icon + text row for contact/metadata lines in modals.
 */
import { memo } from "react";
import Icon from "../atoms/Icon";

const IconText = memo(function IconText({ icon, children, className = "" }) {
  return (
    <div className={`flex items-center gap-2 text-sm text-gray-600 ${className}`}>
      <Icon name={icon} className="w-4 h-4 text-gray-400 shrink-0" />
      {children}
    </div>
  );
});

export default IconText;

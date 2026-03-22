/**
 * Circular user avatar showing initials on a blue gradient background.
 */
import { memo } from "react";

const Avatar = memo(function Avatar({ initials, className = "" }) {
  return (
    <div
      className={`w-8 h-8 rounded-full bg-linear-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-semibold ${className}`}
    >
      {initials}
    </div>
  );
});

export default Avatar;

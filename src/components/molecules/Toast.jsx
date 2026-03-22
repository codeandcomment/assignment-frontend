/**
 * Single toast item: auto-dismiss, manual close, success/error/info styling.
 */
import { memo, useEffect, useState, useCallback } from "react";
import Icon from "../atoms/Icon";

const variantStyles = {
  success: {
    container: "bg-green-50 border-green-200 text-green-800",
    icon: "text-green-500",
    iconName: "check",
  },
  error: {
    container: "bg-red-50 border-red-200 text-red-800",
    icon: "text-red-500",
    iconName: "close",
  },
  info: {
    container: "bg-blue-50 border-blue-200 text-blue-800",
    icon: "text-blue-500",
    iconName: "info",
  },
};

const Toast = memo(function Toast({ id, message, variant = "success", duration = 3000, onDismiss }) {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => onDismiss(id), 200);
    }, duration);
    return () => clearTimeout(timer);
  }, [id, duration, onDismiss]);

  const handleDismiss = useCallback(() => {
    setExiting(true);
    setTimeout(() => onDismiss(id), 200);
  }, [id, onDismiss]);

  const styles = variantStyles[variant] || variantStyles.success;

  return (
    <div
      className={`
        flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg text-sm font-medium
        transition-all duration-200 ease-in-out
        ${styles.container}
        ${visible && !exiting ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}
      `}
    >
      <Icon name={styles.iconName} className={`w-5 h-5 shrink-0 ${styles.icon}`} />
      <span className="flex-1">{message}</span>
      <button
        onClick={handleDismiss}
        className="p-0.5 opacity-60 hover:opacity-100 transition-opacity"
      >
        <Icon name="close" className="w-3.5 h-3.5" />
      </button>
    </div>
  );
});

export default Toast;

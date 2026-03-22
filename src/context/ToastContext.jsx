/**
 * Global toast queue: addToast(message, variant?, duration?) via useToast().
 * Skips duplicate toasts with the same message + variant while one is visible.
 */
/* eslint-disable react-refresh/only-export-components -- Provider + useToast hook share one module */
import { createContext, useCallback, useContext, useState } from "react";
import Toast from "../components/molecules/Toast";

const ToastContext = createContext(null);

/** Monotonic id generator for toast list keys. */
let nextId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(
    (message, variant = "success", duration = 3000) => {
      setToasts((prev) => {
        if (prev.some((t) => t.message === message && t.variant === variant))
          return prev;
        return [...prev, { id: ++nextId, message, variant, duration }];
      });
    },
    [],
  );

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div className="fixed bottom-6 right-6 z-100 flex flex-col gap-2 max-w-sm">
        {toasts.map((t) => (
          <Toast
            key={t.id}
            id={t.id}
            message={t.message}
            variant={t.variant}
            duration={t.duration}
            onDismiss={dismissToast}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/** @returns {(message: string, variant?: string, duration?: number) => void} */
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

/**
 * Centered overlay dialog: backdrop click to close, optional title + leading icon.
 */
import { memo } from "react";
import Button from "../atoms/Button";
import Icon from "../atoms/Icon";

const Modal = memo(function Modal({ open, onClose, title, icon, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-6 pb-2">
          <div className="flex items-center gap-2">
            {icon && <Icon name={icon} className="w-5 h-5 text-gray-500" />}
            <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          </div>
          <Button variant="iconSmall" onClick={onClose}>
            <Icon name="close" className="w-5 h-5" />
          </Button>
        </div>
        <div className="px-6 pb-6">{children}</div>
      </div>
    </div>
  );
});

export default Modal;

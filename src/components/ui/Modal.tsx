import React from "react";

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  width?: string;
}

const Modal: React.FC<ModalProps> = ({ open, title, onClose, children, width = "w-[600px]" }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className={`bg-white ${width} border border-outline shadow-2xl p-lg`}>
        <div className="flex justify-between items-center mb-md">
          <h3 className="font-bold text-[16px]">{title}</h3>
          <span
            className="material-symbols-outlined cursor-pointer text-on-surface-variant hover:text-primary"
            onClick={onClose}
          >
            close
          </span>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;

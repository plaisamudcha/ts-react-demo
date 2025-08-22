import type { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose?(): void;
  children: ReactNode;
}

function Modal({isOpen,children}:ModalProps) {
  if (isOpen) return null;
  return (
    <div className="backdrop">
      {children}
      <button>Click</button>
    </div>
  )
}

export {Modal}
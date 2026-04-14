import React from "react";

interface ModalProps {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  children?: React.ReactNode;
  actions?: React.ReactNode;
}

export default function Modal({ open, title, description, onClose, children, actions }: ModalProps) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h3>{title}</h3>
        </div>
        {description ? <p className="modal-description">{description}</p> : null}
        {children ? <div className="modal-body">{children}</div> : null}
        <div className="modal-actions">
          {actions}
          <button className="btn btn-ghost" onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}

import React from "react";

export default function ConfirmModal({
  open,
  title = "Confirm",
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="tm-modal-backdrop" role="presentation">
      <div
        className="tm-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tm-modal-title"
      >
        <div className="tm-modal-header">
          <h5 id="tm-modal-title" className="tm-modal-title">
            {title}
          </h5>
          <button
            type="button"
            className="tm-modal-close"
            aria-label="Close"
            onClick={onCancel}
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
        <div className="tm-modal-body">
          <p className="mb-0">{message}</p>
        </div>
        <div className="tm-modal-footer">
          <button className="btn btn-outline-light" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

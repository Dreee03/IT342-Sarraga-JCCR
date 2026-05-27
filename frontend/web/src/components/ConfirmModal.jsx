import React from "react";

export default function ConfirmModal({ open, title, message, onConfirm, onCancel, confirmLabel = "Confirm", cancelLabel = "Cancel" }) {
  if (!open) return null;

  return (
    <div style={overlay} role="presentation" onClick={onCancel}>
      <div style={card} onClick={(e) => e.stopPropagation()}>
        <h3 style={{ margin: 0 }}>{title}</h3>
        <p style={{ marginTop: 8 }}>{message}</p>
        <div style={{ display: "flex", gap: 8, marginTop: 12, justifyContent: "flex-end" }}>
          <button onClick={onCancel} style={cancelBtn}>{cancelLabel}</button>
          <button onClick={onConfirm} style={confirmBtn}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed",
  inset: 0,
  display: "grid",
  placeItems: "center",
  background: "rgba(0,0,0,0.5)",
  zIndex: 80
};

const card = {
  width: "min(520px, 96%)",
  padding: 18,
  borderRadius: 10,
  background: "#fff",
  color: "#111",
  boxShadow: "0 12px 40px rgba(0,0,0,0.3)"
};

const confirmBtn = {
  padding: "8px 12px",
  borderRadius: 8,
  background: "#ef4444",
  color: "white",
  border: "none",
  fontWeight: 700
};

const cancelBtn = {
  padding: "8px 12px",
  borderRadius: 8,
  background: "#f3f4f6",
  color: "#111",
  border: "none",
  fontWeight: 700
};

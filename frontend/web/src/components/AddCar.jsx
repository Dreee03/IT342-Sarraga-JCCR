import React, { useRef } from "react";

export default function AddCar({ formData, onChange, onSubmit, onImageChange, submitting, feedback, editing }) {
  const fileInputRef = useRef(null);
  const seatersText = formData.seaters ? `${formData.seaters} seats` : "Seat count not set";
  const vehicleTypeText = formData.vehicleType || "Vehicle type not set";
  const transmissionText = formData.transmission || "Transmission not set";
  const priceText = formData.pricePerDay ? `PHP ${Number(formData.pricePerDay).toLocaleString()}/day` : "Price not set";
  const locationText = formData.latitude && formData.longitude
    ? `${Number(formData.latitude).toFixed(5)}, ${Number(formData.longitude).toFixed(5)}`
    : "Pickup location not set";

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onImageChange?.(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <form onSubmit={onSubmit} style={styles.form}>
      <div style={styles.hero}>
        <div style={styles.heroHeader}>
          <div>
            <p style={styles.eyebrow}>Fleet management</p>
            <h3 style={styles.title}>{editing ? "Edit vehicle details" : "Add a vehicle listing"}</h3>
          </div>
          <span style={styles.modePill}>{editing ? "Update mode" : "Create mode"}</span>
        </div>
        <p style={styles.heroCopy}>
          Keep the owner side consistent with the booking side: clean cards, clear spacing, and one obvious save action.
        </p>
      </div>

      <div style={styles.sectionCard}>
        <p style={styles.sectionTitle}>Vehicle profile</p>
        <div style={styles.grid}>
          <label style={styles.label}>
            Owner Email
            <input name="ownerEmail" type="email" value={formData.ownerEmail} onChange={onChange} style={styles.input} required />
          </label>

          <label style={styles.label}>
            Make / Model
            <input name="makeModel" type="text" value={formData.makeModel} onChange={onChange} style={styles.input} required />
          </label>

          <label style={styles.label}>
            Description
            <textarea name="description" value={formData.description} onChange={onChange} style={styles.textarea} />
          </label>

          <div style={styles.twoCol}>
            <label style={styles.label}>
              Vehicle Type
              <select name="vehicleType" value={formData.vehicleType || ""} onChange={onChange} style={styles.input}>
                <option value="">Select type</option>
                <option value="Sedan">Sedan</option>
                <option value="Hatchback">Hatchback</option>
                <option value="SUV">SUV</option>
                <option value="Van">Van</option>
                <option value="Truck">Truck</option>
                <option value="Motorbike">Motorbike</option>
              </select>
            </label>

            <label style={styles.label}>
              Seaters
              <input name="seaters" type="number" min="1" value={formData.seaters || ""} onChange={onChange} style={styles.input} />
            </label>
          </div>

          <div style={styles.twoCol}>
            <label style={styles.label}>
              Transmission
              <select name="transmission" value={formData.transmission || ""} onChange={onChange} style={styles.input}>
                <option value="">Select transmission</option>
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </label>

            <label style={styles.label}>
              Price Per Day
              <input name="pricePerDay" type="number" min="0" step="0.01" value={formData.pricePerDay} onChange={onChange} style={styles.input} required />
            </label>
          </div>
        </div>
      </div>

      <div style={styles.sectionCard}>
        <p style={styles.sectionTitle}>Media and location</p>
        <div style={styles.grid}>
          <label style={styles.label}>
            Car Image
            <input
              ref={fileInputRef}
              name="imageFile"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={styles.fileInput}
            />
            {formData.imageDataUrl ? <span style={styles.helper}>Image selected and ready to save.</span> : <span style={styles.helper}>Upload a photo so this car stands out in the fleet cards.</span>}
          </label>
          {formData.imageDataUrl ? (
            <div style={styles.previewWrap}>
              <img alt="Car preview" src={formData.imageDataUrl} style={styles.preview} />
            </div>
          ) : null}
          <div style={styles.twoCol}>
            <label style={styles.label}>
              Latitude
              <input name="latitude" type="number" step="0.000001" value={formData.latitude} onChange={onChange} style={styles.input} />
            </label>
            <label style={styles.label}>
              Longitude
              <input name="longitude" type="number" step="0.000001" value={formData.longitude} onChange={onChange} style={styles.input} />
            </label>
          </div>
        </div>
      </div>

      <div style={styles.sectionCard}>
        <p style={styles.sectionTitle}>Customer-facing preview</p>
        <div style={styles.previewCard}>
          <div style={styles.previewHero}>
            <div>
              <p style={styles.previewEyebrow}>What customers will see</p>
              <h4 style={styles.previewTitle}>{formData.makeModel || "Vehicle title goes here"}</h4>
            </div>
            <span style={styles.previewPill}>{priceText}</span>
          </div>
          <div style={styles.previewChips}>
            <span style={styles.previewChip}>{vehicleTypeText}</span>
            <span style={styles.previewChip}>{transmissionText}</span>
            <span style={styles.previewChip}>{seatersText}</span>
            <span style={styles.previewChip}>{locationText}</span>
          </div>
          <p style={styles.previewCopy}>{formData.description || "Add a clear description so customers see the same details they will get in the listing."}</p>
          <div style={styles.previewFooter}>
            <span style={styles.previewFooterLabel}>Owner</span>
            <strong style={styles.previewFooterValue}>{formData.ownerEmail || "Owner email not set"}</strong>
          </div>
        </div>
      </div>

      {feedback.message ? (
        <p
          role="status"
          style={{
            ...styles.message,
            background: feedback.type === "success" ? "rgba(212,175,55,0.12)" : "rgba(127,29,29,0.24)",
            color: feedback.type === "success" ? "#f8fafc" : "#fecaca",
            border: "1px solid rgba(212, 175, 55, 0.28)"
          }}
        >
          {feedback.message}
        </p>
      ) : null}

      <button type="submit" style={styles.button} disabled={submitting}>
        {submitting ? (editing ? "Updating..." : "Saving Vehicle...") : (editing ? "Update Vehicle" : "Save Vehicle")}
      </button>
    </form>
  );
}

const styles = {
  form: {
    display: "grid",
    gap: "1rem",
    color: "#f8fafc"
  },
  hero: {
    display: "grid",
    gap: 10,
    padding: 16,
    borderRadius: 18,
    border: "1px solid rgba(212,175,55,0.18)",
    background: "linear-gradient(135deg, rgba(17,24,39,0.98), rgba(46,46,46,0.95))",
    color: "#f8fafc",
    boxShadow: "0 18px 36px rgba(0, 0, 0, 0.12)"
  },
  heroHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
    flexWrap: "wrap"
  },
  eyebrow: {
    margin: 0,
    textTransform: "uppercase",
    letterSpacing: "0.12em",
    color: "#d4af37",
    fontSize: 11,
    fontWeight: 800
  },
  title: {
    margin: "4px 0 0",
    fontSize: 20,
    lineHeight: 1.15,
    color: "#f8fafc"
  },
  modePill: {
    padding: "7px 11px",
    borderRadius: 999,
    background: "rgba(212,175,55,0.16)",
    color: "#f8fafc",
    fontWeight: 800,
    fontSize: 12,
    whiteSpace: "nowrap"
  },
  heroCopy: {
    margin: 0,
    color: "#d1d5db",
    lineHeight: 1.6
  },
  sectionCard: {
    display: "grid",
    gap: 14,
    padding: 16,
    borderRadius: 18,
    border: "1px solid rgba(212,175,55,0.16)",
    background: "linear-gradient(180deg, rgba(17,24,39,0.96), rgba(31,41,55,0.94))",
    boxShadow: "0 14px 34px rgba(15, 23, 42, 0.18)"
  },
  sectionTitle: {
    margin: 0,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    fontSize: 11,
    color: "#d4af37",
    fontWeight: 800
  },
  grid: {
    display: "grid",
    gap: "0.875rem"
  },
  twoCol: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "0.875rem"
  },
  label: {
    display: "grid",
    gap: "0.5rem",
    padding: "0.9rem",
    borderRadius: "1rem",
    background: "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.03))",
    border: "1px solid rgba(212,175,55,0.14)",
    fontSize: "0.875rem",
    color: "#f8fafc",
    fontWeight: 700
  },
  input: {
    padding: "0.75rem 0.85rem",
    borderRadius: "0.875rem",
    border: "1px solid rgba(212,175,55,0.18)",
    background: "linear-gradient(180deg, rgba(17,24,39,0.96), rgba(31,41,55,0.94))",
    color: "#f8fafc",
    outline: "none"
  },
  textarea: {
    padding: "0.75rem 0.85rem",
    borderRadius: "0.875rem",
    border: "1px solid rgba(212,175,55,0.18)",
    background: "linear-gradient(180deg, rgba(17,24,39,0.96), rgba(31,41,55,0.94))",
    color: "#f8fafc",
    minHeight: "6rem",
    resize: "vertical",
    outline: "none"
  },
  fileInput: {
    padding: "0.5rem 0",
    color: "#e5e7eb"
  },
  helper: {
    fontSize: "0.78rem",
    color: "#cbd5e1",
    fontWeight: 600
  },
  previewWrap: {
    padding: 10,
    borderRadius: 14,
    border: "1px solid rgba(212,175,55,0.16)",
    background: "rgba(255,255,255,0.04)"
  },
  preview: {
    width: "100%",
    maxHeight: "180px",
    objectFit: "cover",
    borderRadius: "1rem",
    border: "1px solid rgba(212,175,55,0.2)",
    boxShadow: "0 10px 24px rgba(15, 23, 42, 0.08)"
  },
  button: {
    marginTop: "0.1rem",
    padding: "0.9rem 1rem",
    border: "none",
    borderRadius: "16px",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 800,
    cursor: "pointer",
    boxShadow: "0 14px 28px rgba(181, 140, 29, 0.24)"
  },
  message: {
    margin: 0,
    padding: "0.625rem 0.75rem",
    borderRadius: "0.875rem",
    fontSize: "0.875rem"
  },
  previewCard: {
    display: "grid",
    gap: 12,
    padding: 16,
    borderRadius: 18,
    border: "1px solid rgba(212,175,55,0.18)",
    background: "linear-gradient(135deg, rgba(10,10,10,0.98), rgba(31,41,55,0.96))",
    color: "#f8fafc"
  },
  previewHero: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
    flexWrap: "wrap"
  },
  previewEyebrow: {
    margin: 0,
    color: "#d4af37",
    textTransform: "uppercase",
    letterSpacing: "0.12em",
    fontSize: 11,
    fontWeight: 800
  },
  previewTitle: {
    margin: "6px 0 0",
    fontSize: 20,
    lineHeight: 1.2,
    color: "#f8fafc"
  },
  previewPill: {
    padding: "8px 12px",
    borderRadius: 999,
    background: "rgba(212,175,55,0.16)",
    border: "1px solid rgba(212,175,55,0.18)",
    color: "#f8fafc",
    fontWeight: 800,
    whiteSpace: "nowrap"
  },
  previewChips: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8
  },
  previewChip: {
    padding: "7px 10px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.04)",
    color: "#e5e7eb",
    fontSize: 12,
    fontWeight: 700
  },
  previewCopy: {
    margin: 0,
    color: "#d1d5db",
    lineHeight: 1.6
  },
  previewFooter: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    flexWrap: "wrap",
    paddingTop: 12,
    borderTop: "1px solid rgba(212,175,55,0.14)"
  },
  previewFooterLabel: {
    color: "#9ca3af",
    fontSize: 12,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.08em"
  },
  previewFooterValue: {
    color: "#f8fafc"
  }
};

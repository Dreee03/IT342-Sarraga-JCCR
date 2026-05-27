import React, { useMemo, useState } from "react";

const addonPricing = {
  chauffeur: 2500,
  airportMeetAndGreet: 1800
};

function toCurrency(value) {
  return `PHP ${Number(value || 0).toLocaleString()}`;
}

export default function BookingModal({ car, renterEmail, onClose, onConfirm }) {
  const [step, setStep] = useState(1);
  const [dates, setDates] = useState({ start: "", end: "" });
  const [addOns, setAddOns] = useState({ chauffeur: false, airportMeetAndGreet: false });
  const [error, setError] = useState("");

  const rate = Number(car?.pricePerDay ?? car?.price ?? 0);

  const tripSummary = useMemo(() => {
    if (!dates.start || !dates.end) {
      return { days: 0, total: rate };
    }

    const start = new Date(dates.start);
    const end = new Date(dates.end);
    const days = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1);
    const extras = Object.entries(addOns).reduce((sum, [key, enabled]) => sum + (enabled ? addonPricing[key] : 0), 0);
    return { days, total: days * rate + extras };
  }, [addOns, dates.end, dates.start, rate]);

  const closeIfBackdrop = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  const confirm = async () => {
    if (!dates.start || !dates.end) {
      setError("Please choose a start and end date.");
      return;
    }
    if (dates.end < dates.start) {
      setError("End date must be the same as or later than the start date.");
      return;
    }

    setError("");
    await onConfirm({ dates, addOns, total: tripSummary.total });
  };

  return (
    <div style={styles.overlay} onClick={closeIfBackdrop} role="presentation">
      <div style={styles.card}>
        <button type="button" onClick={onClose} style={styles.closeBtn} aria-label="Close booking modal">×</button>

        <div style={styles.progressBar} aria-hidden="true">
          <div style={{ ...styles.progressFill, width: `${(step / 3) * 100}%` }} />
        </div>

        {step === 1 ? (
          <div style={styles.step}>
            <p style={styles.eyebrow}>Step 1 · Visual confirmation</p>
            <h3 style={styles.title}>You chose a masterpiece</h3>
            <div style={{ ...styles.hero, background: car?.tone || "linear-gradient(135deg,#235d7e,#7fc7ff)" }}>
              <div style={styles.heroGlow} />
              <div style={styles.heroPlate}>{car?.makeModel?.slice(0, 1)?.toUpperCase() || "J"}</div>
            </div>
            <div style={styles.summaryLine}>
              <strong>{car?.makeModel || "Selected vehicle"}</strong>
              <span>{toCurrency(rate)} / day</span>
            </div>
            <button type="button" onClick={() => setStep(2)} style={styles.primaryBtn}>Select Dates →</button>
          </div>
        ) : null}

        {step === 2 ? (
          <div style={styles.step}>
            <p style={styles.eyebrow}>Step 2 · Date timeline</p>
            <h3 style={styles.title}>When are you driving?</h3>
            <div style={styles.dateGrid}>
              <label style={styles.label}>
                Start date
                <input type="date" value={dates.start} onChange={(event) => setDates((current) => ({ ...current, start: event.target.value }))} style={styles.input} />
              </label>
              <label style={styles.label}>
                End date
                <input type="date" value={dates.end} onChange={(event) => setDates((current) => ({ ...current, end: event.target.value }))} style={styles.input} />
              </label>
            </div>
            <div style={styles.actionRow}>
              <button type="button" onClick={() => setStep(1)} style={styles.secondaryBtn}>Back</button>
              <button type="button" onClick={() => setStep(3)} style={styles.primaryBtn}>Add-ons →</button>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div style={styles.step}>
            <p style={styles.eyebrow}>Step 3 · Premium add-ons</p>
            <h3 style={styles.title}>Confirm your luxury experience</h3>

            <div style={styles.addOnList}>
              {[
                ["chauffeur", "Chauffeur service", addonPricing.chauffeur],
                ["airportMeetAndGreet", "Airport meet & greet", addonPricing.airportMeetAndGreet]
              ].map(([key, label, price]) => (
                <label key={key} style={styles.addOnItem}>
                  <input type="checkbox" checked={Boolean(addOns[key])} onChange={(event) => setAddOns((current) => ({ ...current, [key]: event.target.checked }))} />
                  <span>
                    <strong>{label}</strong>
                    <small>{toCurrency(price)}</small>
                  </span>
                </label>
              ))}
            </div>

            <div style={styles.summaryBox}>
              <p>Vehicle: {car?.makeModel || "—"}</p>
              <p>Renter: {renterEmail || "—"}</p>
              <p>Duration: {dates.start || "—"} to {dates.end || "—"} ({tripSummary.days || 0} day(s))</p>
              <h4 style={styles.totalLine}>Total: {toCurrency(tripSummary.total)}</h4>
            </div>

            {error ? <p style={styles.error}>{error}</p> : null}

            <div style={styles.actionRow}>
              <button type="button" onClick={() => setStep(2)} style={styles.secondaryBtn}>Back</button>
              <button type="button" onClick={confirm} style={styles.primaryBtn}>Secure Booking</button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.72)",
    backdropFilter: "blur(10px)",
    display: "grid",
    placeItems: "center",
    zIndex: 80,
    padding: "1.125rem"
  },
  card: {
    width: "min(42.5rem, 100%)",
    borderRadius: "1.75rem",
    border: "1px solid rgba(212,175,55,0.18)",
    background: "linear-gradient(180deg, rgba(18,18,18,0.96), rgba(8,8,8,0.94))",
    boxShadow: "0 30px 80px rgba(0,0,0,0.55)",
    padding: "1.375rem",
    position: "relative"
  },
  closeBtn: {
    position: "absolute",
    top: "0.75rem",
    right: "0.75rem",
    width: "2.375rem",
    height: "2.375rem",
    borderRadius: "999px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)",
    color: "#f8fafc",
    fontSize: "1.375rem",
    cursor: "pointer"
  },
  progressBar: {
    height: "0.5rem",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.06)",
    overflow: "hidden",
    marginBottom: "1.125rem"
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(135deg, #d4af37, #f6e08c)",
    transition: "width 240ms ease"
  },
  step: {
    display: "grid",
    gap: "0.875rem"
  },
  eyebrow: {
    margin: 0,
    color: "#d4af37",
    fontSize: "0.75rem",
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    fontWeight: 800
  },
  title: {
    margin: 0,
    color: "#f8fafc",
    fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
    letterSpacing: "-0.04em"
  },
  hero: {
    minHeight: "10rem",
    borderRadius: "1.375rem",
    position: "relative",
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.08)"
  },
  heroGlow: {
    position: "absolute",
    inset: "auto auto -1.75rem -1.125rem",
    width: "11.25rem",
    height: "11.25rem",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(255,255,255,0.4), transparent 62%)",
    filter: "blur(10px)"
  },
  heroPlate: {
    position: "absolute",
    right: "1rem",
    bottom: "1rem",
    width: "4.5rem",
    height: "4.5rem",
    borderRadius: "1.25rem",
    display: "grid",
    placeItems: "center",
    background: "rgba(0,0,0,0.22)",
    color: "#fff",
    fontWeight: 900,
    fontSize: "1.75rem",
    border: "1px solid rgba(255,255,255,0.16)"
  },
  summaryLine: {
    display: "flex",
    justifyContent: "space-between",
    gap: "0.75rem",
    color: "#f8fafc",
    flexWrap: "wrap"
  },
  dateGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "0.75rem"
  },
  label: {
    display: "grid",
    gap: "0.375rem",
    color: "#cbd5e1",
    fontSize: "0.8125rem",
    fontWeight: 700
  },
  input: {
    padding: "0.75rem 0.875rem",
    borderRadius: "0.75rem",
    border: "1px solid rgba(212,175,55,0.18)",
    background: "rgba(255,255,255,0.06)",
    color: "#f8fafc"
  },
  actionRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "0.75rem",
    flexWrap: "wrap"
  },
  primaryBtn: {
    padding: "0.75rem 1rem",
    borderRadius: "999px",
    border: "none",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 900,
    cursor: "pointer"
  },
  secondaryBtn: {
    padding: "0.75rem 1rem",
    borderRadius: "999px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.04)",
    color: "#f8fafc",
    fontWeight: 800,
    cursor: "pointer"
  },
  addOnList: {
    display: "grid",
    gap: "0.625rem"
  },
  addOnItem: {
    display: "flex",
    gap: "0.75rem",
    alignItems: "center",
    padding: "0.75rem 0.875rem",
    borderRadius: "0.875rem",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.03)",
    color: "#f8fafc"
  },
  summaryBox: {
    padding: "1rem",
    borderRadius: "1rem",
    border: "1px solid rgba(212,175,55,0.16)",
    background: "rgba(255,255,255,0.04)",
    color: "#cbd5e1",
    display: "grid",
    gap: "0.5rem"
  },
  totalLine: {
    margin: 0,
    color: "#f8fafc",
    fontSize: "1.125rem"
  },
  error: {
    margin: 0,
    padding: "0.625rem 0.75rem",
    borderRadius: "0.75rem",
    background: "rgba(239,68,68,0.12)",
    border: "1px solid rgba(239,68,68,0.28)",
    color: "#fecaca"
  }
};

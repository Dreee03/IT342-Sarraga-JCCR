export const authShellStyles = {
  app: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: "24px",
    background:
      "radial-gradient(circle at top, rgba(212, 175, 55, 0.2), transparent 34%), linear-gradient(160deg, #050505 0%, #0b0b0b 52%, #1a1a1a 100%)"
  },
  shell: {
    width: "min(100%, 980px)",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "24px",
    alignItems: "stretch"
  },
  hero: {
    padding: "32px",
    borderRadius: "24px",
    color: "#f8fafc",
    background:
      "linear-gradient(180deg, rgba(15, 15, 15, 0.92), rgba(10, 10, 10, 0.82)), linear-gradient(135deg, rgba(212, 175, 55, 0.08), rgba(255, 255, 255, 0.02))",
    border: "1px solid rgba(212, 175, 55, 0.35)",
    boxShadow: "0 24px 80px rgba(0, 0, 0, 0.5)",
    backdropFilter: "blur(14px)",
    animation: "fadeSlideIn 500ms ease-out"
  },
  panel: {
    padding: "28px",
    borderRadius: "24px",
    background: "linear-gradient(180deg, rgba(12,12,12,0.96), rgba(8,8,8,0.9))",
    boxShadow: "0 24px 72px rgba(0, 0, 0, 0.6)",
    border: "1px solid rgba(212, 175, 55, 0.18)",
    animation: "fadeSlideIn 650ms ease-out",
    color: "#f8fafc"
  },
  eyebrow: {
    margin: 0,
    textTransform: "uppercase",
    letterSpacing: "0.22em",
    fontSize: "12px",
    color: "#d4af37"
  },
  title: {
    margin: "14px 0 12px",
    fontSize: "clamp(2rem, 3.5vw, 3.3rem)",
    lineHeight: 1.08,
    letterSpacing: "-0.05em"
  },
  description: {
    margin: 0,
    maxWidth: "38ch",
    color: "#e5e7eb",
    fontSize: "15px",
    lineHeight: 1.7
  },
  featureList: {
    listStyle: "none",
    padding: 0,
    margin: "28px 0 0",
    display: "grid",
    gap: "12px",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))"
  },
  featureItem: {
    padding: "14px 16px",
    borderRadius: "16px",
    background: "rgba(255, 255, 255, 0.08)",
    border: "1px solid rgba(212, 175, 55, 0.18)"
  },
  cardTitle: {
    margin: 0,
    fontSize: "15px",
    fontWeight: 700,
    color: "#f8fafc"
  },
  cardText: {
    margin: "6px 0 0",
    fontSize: "14px",
    lineHeight: 1.6,
    color: "#d1d5db"
  },
  statusCard: {
    padding: "16px",
    borderRadius: "16px",
    background: "linear-gradient(135deg, rgba(212, 175, 55, 0.06), rgba(255, 255, 255, 0.02))",
    border: "1px solid rgba(212, 175, 55, 0.12)",
    color: "#f8fafc"
  },
  dashboardWrapper: {
    textAlign: "left",
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },
  actionButton: {
    padding: "12px 16px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontSize: "15px",
    fontWeight: 700,
    cursor: "pointer",
    alignSelf: "flex-start"
  }
};
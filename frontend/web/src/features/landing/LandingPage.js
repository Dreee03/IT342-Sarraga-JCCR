const styles = {
  wrapper: {
    display: "grid",
    gap: "24px"
  },
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    padding: "2px 2px 12px"
  },
  navBrand: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    minWidth: 0
  },
  navMark: {
    width: "34px",
    height: "34px",
    borderRadius: "12px",
    display: "grid",
    placeItems: "center",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 900,
    flexShrink: 0
  },
  navName: {
    margin: 0,
    fontSize: "14px",
    fontWeight: 800,
    color: "#f8fafc"
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    flexWrap: "wrap",
    color: "#e5e7eb",
    fontSize: "13px",
    fontWeight: 700
  },
  navLink: {
    textDecoration: "none",
    color: "inherit"
  },
  topRow: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.05fr) minmax(320px, 0.95fr)",
    gap: "20px",
    alignItems: "stretch"
  },
  hero: {
    position: "relative",
    overflow: "hidden",
    padding: "32px 32px 36px",
    minHeight: "520px",
    borderRadius: "30px",
    color: "#f8fafc",
    background:
      "radial-gradient(circle at top right, rgba(212, 175, 55, 0.16), transparent 28%), linear-gradient(180deg, rgba(10, 10, 10, 0.99), rgba(5, 5, 5, 0.94))",
    border: "1px solid rgba(212, 175, 55, 0.34)",
    boxShadow: "0 28px 90px rgba(0, 0, 0, 0.46)",
    animation: "fadeSlideIn 520ms ease-out"
  },
  eyebrow: {
    margin: 0,
    textTransform: "uppercase",
    letterSpacing: "0.26em",
    fontSize: "11px",
    color: "#d4af37"
  },
  title: {
    margin: "16px 0 12px",
    fontSize: "clamp(2.55rem, 5vw, 4.5rem)",
    lineHeight: 0.98,
    letterSpacing: "-0.06em",
    maxWidth: "12ch"
  },
  description: {
    margin: 0,
    maxWidth: "42ch",
    color: "#d1d5db",
    fontSize: "15px",
    lineHeight: 1.75
  },
  ctaRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "28px"
  },
  primaryButton: {
    padding: "13px 18px",
    border: "none",
    borderRadius: "999px",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 800,
    cursor: "pointer",
    boxShadow: "0 14px 30px rgba(212, 175, 55, 0.25)"
  },
  secondaryButton: {
    padding: "13px 18px",
    borderRadius: "999px",
    border: "1px solid rgba(212, 175, 55, 0.32)",
    background: "rgba(255, 255, 255, 0.04)",
    color: "#f8fafc",
    fontWeight: 800,
    cursor: "pointer"
  },
  note: {
    margin: "16px 0 0",
    color: "#9ca3af",
    fontSize: "13px"
  },
  orbit: {
    position: "absolute",
    inset: "auto -12% -16% auto",
    width: "220px",
    height: "220px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(212, 175, 55, 0.28) 0%, rgba(212, 175, 55, 0.05) 55%, transparent 72%)",
    filter: "blur(4px)",
    pointerEvents: "none"
  },
  spotlight: {
    position: "absolute",
    inset: "-30% auto auto -18%",
    width: "260px",
    height: "260px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 68%)",
    pointerEvents: "none"
  },
  cardGrid: {
    display: "grid",
    gap: "16px",
    alignContent: "start"
  },
  featureCard: {
    padding: "20px",
    borderRadius: "22px",
    background: "linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(247, 247, 247, 0.96))",
    border: "1px solid rgba(212, 175, 55, 0.18)",
    boxShadow: "0 18px 44px rgba(0, 0, 0, 0.16)"
  },
  featureTitle: {
    margin: 0,
    fontSize: "15px",
    fontWeight: 800,
    color: "#111111"
  },
  featureText: {
    margin: "8px 0 0",
    color: "#4b5563",
    fontSize: "14px",
    lineHeight: 1.65
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "14px"
  },
  statCard: {
    padding: "18px",
    borderRadius: "20px",
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(212, 175, 55, 0.16)",
    color: "#f8fafc"
  },
  statValue: {
    margin: 0,
    fontSize: "1.8rem",
    lineHeight: 1,
    color: "#d4af37",
    fontWeight: 800
  },
  statLabel: {
    margin: "8px 0 0",
    color: "#e5e7eb",
    fontSize: "13px",
    lineHeight: 1.5
  },
  carStage: {
    position: "absolute",
    right: "-4%",
    bottom: "10%",
    width: "58%",
    maxWidth: "460px",
    aspectRatio: "1.55 / 1",
    display: "grid",
    placeItems: "center",
    pointerEvents: "none"
  },
  carHalo: {
    position: "absolute",
    width: "72%",
    aspectRatio: "1 / 1",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(240, 36, 98, 0.95) 0%, rgba(212, 175, 55, 0.18) 70%, transparent 72%)",
    opacity: 0.85,
    filter: "saturate(1.2)"
  },
  carBody: {
    position: "relative",
    width: "100%",
    height: "34%",
    marginTop: "8%",
    borderRadius: "60px 110px 34px 34px / 60px 90px 26px 26px",
    background: "linear-gradient(180deg, #5b6470 0%, #1b1f24 48%, #090a0d 100%)",
    boxShadow: "0 28px 40px rgba(0, 0, 0, 0.5)",
    transform: "skewX(-10deg)"
  },
  carRoof: {
    position: "absolute",
    left: "28%",
    top: "-34%",
    width: "42%",
    height: "52%",
    borderRadius: "40px 44px 10px 10px",
    background: "linear-gradient(180deg, #777f8a 0%, #21262b 100%)",
    transform: "skewX(-10deg)"
  },
  carWindow: {
    position: "absolute",
    left: "31%",
    top: "-28%",
    width: "34%",
    height: "28%",
    borderRadius: "16px 24px 8px 8px",
    background: "linear-gradient(180deg, rgba(255,255,255,0.55), rgba(10, 10, 10, 0.4))",
    transform: "skewX(-10deg)"
  },
  wheel: {
    position: "absolute",
    bottom: "-10%",
    width: "16%",
    aspectRatio: "1 / 1",
    borderRadius: "50%",
    background: "#050505",
    border: "6px solid #272727",
    boxShadow: "0 10px 18px rgba(0, 0, 0, 0.45)"
  },
  wheelFront: {
    left: "16%"
  },
  wheelRear: {
    right: "14%"
  },
  carDetail: {
    position: "absolute",
    left: "9%",
    right: "8%",
    bottom: "11%",
    height: "6px",
    borderRadius: "999px",
    background: "linear-gradient(90deg, rgba(255,255,255,0.08), rgba(255,255,255,0.7), rgba(255,255,255,0.08))"
  }
};

function Icon({ name, size = 36 }) {
  const common = { width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: 1.6 };
  if (name === "fleet") {
    return (
      <svg viewBox="0 0 24 24" style={{ ...common }} aria-hidden>
        <rect x="1" y="6" width="20" height="8" rx="2" strokeOpacity="0.9" />
        <circle cx="7" cy="16" r="1.6" />
        <circle cx="17" cy="16" r="1.6" />
        <path d="M3 8v-2a2 2 0 0 1 2-2h3" />
      </svg>
    );
  }
  if (name === "pickup") {
    return (
      <svg viewBox="0 0 24 24" style={{ ...common }} aria-hidden>
        <path d="M12 2C8.1 2 5 5.1 5 9c0 5.3 7 13 7 13s7-7.7 7-13c0-3.9-3.1-7-7-7z" />
        <circle cx="12" cy="9" r="2.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" style={{ ...common }} aria-hidden>
      <path d="M18 8a6 6 0 1 1-12 0" />
      <path d="M6 22v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
    </svg>
  );
}

function LandingPage({ onLoginClick, onSignUpClick }) {
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 28 }}>
      <div style={{ width: 'min(1200px, 96%)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg,#d4af37,#b58c1d)', display: 'grid', placeItems: 'center', color: '#111', fontWeight: 900, boxShadow: '0 10px 28px rgba(212,175,55,0.14)' }}>J</div>
            <div>
              <div style={{ fontWeight: 800, color: '#f8fafc', fontSize: 18 }}>JCCR Drive</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>Premium rentals</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={onLoginClick} className="btn btn-ghost">Log In</button>
            <button onClick={onSignUpClick} className="btn btn-primary">Sign Up</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, alignItems: 'center' }}>
          <section style={{ padding: 56, borderRadius: 22, background: 'linear-gradient(180deg, rgba(10,10,10,0.98), rgba(6,6,6,0.9))', border: '1px solid rgba(212,175,55,0.12)', boxShadow: '0 40px 120px rgba(0,0,0,0.7)' }}>
            <p style={{ margin: 0, textTransform: 'uppercase', color: '#d4af37', letterSpacing: '.22em', fontSize: 12 }}>JCCR Car Rental</p>
            <h1 style={{ margin: '12px 0 6px', color: '#f8fafc', fontSize: 'clamp(2.6rem,4.5vw,4.8rem)', lineHeight: 1 }}>Drive something worth remembering.</h1>
            <div style={{ height: 20 }} />

            <div style={{ position: 'relative', width: '100%', height: 260, display: 'grid', placeItems: 'center' }}>
              <div style={{ position: 'absolute', width: '66%', height: '66%', borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,175,55,0.28), rgba(212,175,55,0.06))', filter: 'blur(24px)' }} />
              <div style={{ width: '86%', height: '46%', borderRadius: 28, background: 'linear-gradient(180deg,#606770,#0e1113)', boxShadow: '0 28px 40px rgba(0,0,0,0.6)', transform: 'translateY(6%) rotate(-4deg)' }} />
            </div>
          </section>

          <aside style={{ display: 'grid', gap: 16 }}>
            {[
              { k: 'fleet', title: 'Fleet Showcase', sub: 'Curated luxury vehicles' },
              { k: 'pickup', title: 'Quick Pickup', sub: 'Fast, flexible collection' },
              { k: 'support', title: 'Elite Support', sub: 'Concierge-level service' }
            ].map((it) => (
              <div key={it.k} style={{ padding: 18, borderRadius: 14, background: 'linear-gradient(180deg, rgba(18,18,18,0.96), rgba(12,12,12,0.92))', border: '1px solid rgba(212,175,55,0.12)', display: 'flex', gap: 12, alignItems: 'center', boxShadow: '0 14px 36px rgba(0,0,0,0.5)' }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, display: 'grid', placeItems: 'center', background: 'rgba(212,175,55,0.04)', border: '1px solid rgba(212,175,55,0.12)', color: '#d4af37' }}>
                  <Icon name={it.k} size={22} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, color: '#f8fafc' }}>{it.title}</div>
                  <div style={{ color: '#9ca3af', fontSize: 13 }}>{it.sub}</div>
                </div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
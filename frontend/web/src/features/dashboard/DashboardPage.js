import { useMemo, useState } from "react";
import BookingForm from "../rental/BookingForm";
import MapView from "../rental/MapView";

const featuredVehicles = [
  {
    id: 101,
    makeModel: "BMW M3 Series Limited",
    location: "Alabang, Muntinlupa",
    pricePerDay: 8800,
    status: "Manual",
    tone: "linear-gradient(135deg, #235d7e, #7fc7ff)"
  },
  {
    id: 102,
    makeModel: "BMW X3 Sport Package",
    location: "Makati, Metro Manila",
    pricePerDay: 8400,
    status: "Automatic",
    tone: "linear-gradient(135deg, #2f3a4f, #8ca2c7)"
  },
  {
    id: 103,
    makeModel: "Porsche Carrera GT 911",
    location: "Bonifacio Global City",
    pricePerDay: 9400,
    status: "Premium",
    tone: "linear-gradient(135deg, #8f6a00, #ffd84d)"
  },
  {
    id: 104,
    makeModel: "BMW Deleo Liana",
    location: "Pasig City",
    pricePerDay: 7600,
    status: "Manual",
    tone: "linear-gradient(135deg, #18242f, #5f7188)"
  },
  {
    id: 105,
    makeModel: "Maximuside M3 1494K",
    location: "Quezon City",
    pricePerDay: 7900,
    status: "Sedan",
    tone: "linear-gradient(135deg, #38464d, #a5b7c3)"
  },
  {
    id: 106,
    makeModel: "Fiat Kareyhightry",
    location: "Taguig City",
    pricePerDay: 7200,
    status: "Compact",
    tone: "linear-gradient(135deg, #3c3025, #a58a5e)"
  }
];

const quickStats = [
  { label: "Available today", value: "24" },
  { label: "Reservations", value: "18" },
  { label: "Active pickups", value: "06" }
];

const recentActivity = [
  { title: "Booking confirmed", detail: "BMW M3 Series Limited reserved for tomorrow morning." },
  { title: "Pickup updated", detail: "City pickup point moved closer to BGC." },
  { title: "New review", detail: "Customer feedback added for the Carrera GT 911." }
];

const styles = {
  page: {
    minHeight: "100vh",
    color: "#f8fafc",
    background:
      "radial-gradient(circle at top left, rgba(212, 175, 55, 0.12), transparent 28%), radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.04), transparent 18%), linear-gradient(180deg, #070707 0%, #111111 100%)",
    padding: "18px"
  },
  shell: {
    width: "min(100%, 1480px)",
    margin: "0 auto",
    display: "grid",
    gap: "18px"
  },
  nav: {
    position: "sticky",
    top: "18px",
    zIndex: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    padding: "16px 18px",
    borderRadius: "22px",
    border: "1px solid rgba(212, 175, 55, 0.16)",
    background: "rgba(12, 12, 12, 0.78)",
    backdropFilter: "blur(18px)",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.34)"
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    minWidth: 0
  },
  mark: {
    width: "42px",
    height: "42px",
    borderRadius: "14px",
    display: "grid",
    placeItems: "center",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 900,
    flexShrink: 0,
    boxShadow: "0 12px 28px rgba(212, 175, 55, 0.22)"
  },
  brandCopy: {
    display: "grid",
    gap: "2px",
    minWidth: 0
  },
  brandName: {
    margin: 0,
    fontSize: "16px",
    fontWeight: 800,
    letterSpacing: "-0.02em"
  },
  brandMeta: {
    margin: 0,
    fontSize: "12px",
    color: "#9ca3af"
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap"
  },
  navLink: {
    border: "none",
    borderRadius: "999px",
    padding: "10px 14px",
    background: "transparent",
    color: "#e5e7eb",
    fontWeight: 700,
    cursor: "pointer"
  },
  navLinkActive: {
    border: "1px solid rgba(212, 175, 55, 0.32)",
    background: "rgba(212, 175, 55, 0.12)",
    color: "#f8fafc"
  },
  navActions: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginLeft: "auto"
  },
  search: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    minWidth: "240px",
    padding: "10px 14px",
    borderRadius: "999px",
    border: "1px solid rgba(212, 175, 55, 0.18)",
    background: "rgba(255, 255, 255, 0.04)"
  },
  searchInput: {
    border: "none",
    outline: "none",
    background: "transparent",
    color: "#f8fafc",
    width: "100%"
  },
  profileChip: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "8px 12px",
    borderRadius: "999px",
    border: "1px solid rgba(212, 175, 55, 0.22)",
    background: "rgba(255, 255, 255, 0.04)"
  },
  avatar: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    display: "grid",
    placeItems: "center",
    background: "linear-gradient(135deg, #d4af37, #f6e08c)",
    color: "#111111",
    fontWeight: 900,
    flexShrink: 0
  },
  profileText: {
    display: "grid",
    gap: "2px"
  },
  profileName: {
    margin: 0,
    fontSize: "13px",
    fontWeight: 700
  },
  profileRole: {
    margin: 0,
    fontSize: "11px",
    color: "#9ca3af"
  },
  signOutButton: {
    padding: "10px 14px",
    borderRadius: "999px",
    border: "1px solid rgba(212, 175, 55, 0.3)",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 800,
    cursor: "pointer"
  },
  heroGrid: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.65fr) minmax(320px, 0.95fr)",
    gap: "18px"
  },
  heroCard: {
    position: "relative",
    overflow: "hidden",
    padding: "28px",
    borderRadius: "28px",
    border: "1px solid rgba(212, 175, 55, 0.28)",
    background:
      "radial-gradient(circle at top right, rgba(212, 175, 55, 0.16), transparent 30%), linear-gradient(180deg, rgba(16, 16, 16, 0.96), rgba(9, 9, 9, 0.92))",
    boxShadow: "0 26px 80px rgba(0, 0, 0, 0.4)"
  },
  heroEyebrow: {
    margin: 0,
    fontSize: "12px",
    letterSpacing: "0.24em",
    textTransform: "uppercase",
    color: "#d4af37"
  },
  heroTitle: {
    margin: "12px 0 10px",
    fontSize: "clamp(2rem, 3.8vw, 3.8rem)",
    lineHeight: 1,
    letterSpacing: "-0.06em",
    maxWidth: "12ch"
  },
  heroDescription: {
    margin: 0,
    maxWidth: "54ch",
    color: "#d1d5db",
    fontSize: "15px",
    lineHeight: 1.75
  },
  heroActions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "22px"
  },
  primaryButton: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "999px",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 800,
    cursor: "pointer"
  },
  secondaryButton: {
    padding: "12px 18px",
    borderRadius: "999px",
    border: "1px solid rgba(212, 175, 55, 0.3)",
    background: "rgba(255, 255, 255, 0.03)",
    color: "#f8fafc",
    fontWeight: 800,
    cursor: "pointer"
  },
  heroGlow: {
    position: "absolute",
    inset: "auto -14% -22% auto",
    width: "280px",
    height: "280px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(212, 175, 55, 0.28) 0%, rgba(212, 175, 55, 0.05) 48%, transparent 70%)",
    pointerEvents: "none"
  },
  statsPanel: {
    display: "grid",
    gap: "14px"
  },
  statCard: {
    padding: "18px",
    borderRadius: "22px",
    border: "1px solid rgba(212, 175, 55, 0.2)",
    background: "linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(245, 245, 245, 0.94))",
    color: "#111111"
  },
  statValue: {
    margin: 0,
    fontSize: "2rem",
    lineHeight: 1,
    fontWeight: 900,
    color: "#111111"
  },
  statLabel: {
    margin: "8px 0 0",
    fontSize: "13px",
    color: "#4b5563",
    lineHeight: 1.5
  },
  contentGrid: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.65fr) minmax(320px, 0.9fr)",
    gap: "18px",
    alignItems: "start"
  },
  sectionCard: {
    padding: "24px",
    borderRadius: "26px",
    border: "1px solid rgba(212, 175, 55, 0.12)",
    background: "linear-gradient(180deg, rgba(12,12,12,0.96), rgba(7,7,7,0.92))",
    boxShadow: "0 18px 48px rgba(0, 0, 0, 0.5)",
    color: "#f8fafc"
  },
  sectionHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "16px"
  },
  sectionTitle: {
    margin: 0,
    fontSize: "18px",
    fontWeight: 900,
    letterSpacing: "-0.03em"
  },
  sectionMeta: {
    margin: 0,
    fontSize: "13px",
    color: "#6b7280"
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "14px"
  },
  vehicleCard: {
    position: "relative",
    overflow: "hidden",
    minHeight: "280px",
    padding: "16px",
    borderRadius: "24px",
    border: "1px solid rgba(212, 175, 55, 0.12)",
    background: "linear-gradient(180deg, rgba(18,18,18,0.96), rgba(12,12,12,0.92))",
    boxShadow: "0 20px 44px rgba(0, 0, 0, 0.6)"
  },
  vehicleArt: {
    height: "128px",
    borderRadius: "18px",
    marginBottom: "14px",
    position: "relative",
    overflow: "hidden"
  },
  vehicleBubble: {
    position: "absolute",
    inset: "auto auto -30px -16px",
    width: "140px",
    height: "140px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.16)",
    filter: "blur(4px)"
  },
  vehicleName: {
    margin: 0,
    fontSize: "16px",
    fontWeight: 800,
    lineHeight: 1.25
  },
  vehicleLocation: {
    margin: "6px 0 0",
    fontSize: "13px",
    color: "#6b7280"
  },
  vehicleMeta: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
    marginTop: "12px",
    fontSize: "13px",
    color: "#4b5563"
  },
  vehiclePill: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "6px 10px",
    borderRadius: "999px",
    border: "1px solid rgba(212, 175, 55, 0.18)",
    background: "rgba(212, 175, 55, 0.1)",
    color: "#7a5a00",
    fontWeight: 700,
    fontSize: "12px"
  },
  vehicleButton: {
    width: "100%",
    marginTop: "14px",
    padding: "10px 14px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 800,
    cursor: "pointer"
  },
  sidebar: {
    display: "grid",
    gap: "18px"
  },
  panelDark: {
    padding: "22px",
    borderRadius: "26px",
    border: "1px solid rgba(212, 175, 55, 0.2)",
    background:
      "linear-gradient(180deg, rgba(12, 12, 12, 0.96), rgba(7, 7, 7, 0.92))",
    boxShadow: "0 18px 50px rgba(0, 0, 0, 0.35)",
    color: "#f8fafc"
  },
  panelLight: {
    padding: "22px",
    borderRadius: "26px",
    border: "1px solid rgba(212, 175, 55, 0.12)",
    background: "linear-gradient(180deg, rgba(14,14,14,0.96), rgba(10,10,10,0.92))",
    boxShadow: "0 18px 48px rgba(0, 0, 0, 0.45)",
    color: "#f8fafc"
  },
  activityList: {
    display: "grid",
    gap: "12px"
  },
  activityItem: {
    padding: "12px 14px",
    borderRadius: "16px",
    background: "rgba(255, 255, 255, 0.04)",
    border: "1px solid rgba(212, 175, 55, 0.12)"
  },
  activityTitle: {
    margin: 0,
    fontSize: "14px",
    fontWeight: 800
  },
  activityDetail: {
    margin: "6px 0 0",
    fontSize: "13px",
    lineHeight: 1.5,
    color: "#d1d5db"
  },
  mapWrap: {
    borderRadius: "20px",
    overflow: "hidden",
    border: "1px solid rgba(212, 175, 55, 0.18)"
  },
  bookingWrap: {
    marginTop: "14px"
  },
  emptyState: {
    margin: 0,
    padding: "12px 14px",
    borderRadius: "14px",
    background: "rgba(212, 175, 55, 0.1)",
    border: "1px solid rgba(212, 175, 55, 0.18)",
    color: "#7a5a00",
    fontSize: "14px"
  }
};

function DashboardPage({ userEmail, userRole, onLogout }) {
  const [query, setQuery] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState(featuredVehicles[0]);
  const [bookingNote, setBookingNote] = useState("");

  const visibleVehicles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return featuredVehicles;
    }

    return featuredVehicles.filter((vehicle) => {
      return [vehicle.makeModel, vehicle.location, vehicle.status]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [query]);

  const handleBooked = () => {
    setBookingNote("Reservation request submitted. The rental team will confirm the booking shortly.");
  };

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <header style={styles.nav}>
          <div style={styles.brand}>
            <div style={styles.mark}>J</div>
            <div style={styles.brandCopy}>
              <p style={styles.brandName}>JCCR Drive</p>
              <p style={styles.brandMeta}>Premium rentals and bookings</p>
            </div>
          </div>

          <nav style={styles.navLinks} aria-label="Dashboard navigation">
            <button type="button" className="btn btn-primary">Discover</button>
            <button type="button" className="btn btn-ghost">Fleet</button>
            <button type="button" className="btn btn-ghost">Bookings</button>
            <button type="button" className="btn btn-ghost">Support</button>
          </nav>

          <div style={styles.navActions}>
            <label style={styles.search} aria-label="Search vehicles">
              <span style={{ color: "#9ca3af", fontSize: "13px" }}>⌕</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                style={styles.searchInput}
                placeholder="Search car type"
              />
            </label>

            <div style={styles.profileChip}>
              <div style={styles.avatar}>{(userEmail || "J").slice(0, 1).toUpperCase()}</div>
              <div style={styles.profileText}>
                <p style={styles.profileName}>{userEmail || "Guest user"}</p>
                <p style={styles.profileRole}>{userRole || "CUSTOMER"}</p>
              </div>
            </div>

            <button type="button" style={styles.signOutButton} onClick={onLogout}>
              Logout
            </button>
          </div>
        </header>

        <section style={styles.heroGrid}>
          <article style={styles.heroCard}>
            <div style={styles.heroGlow} aria-hidden="true" />
            <p style={styles.heroEyebrow}>Discover</p>
            <h1 style={styles.heroTitle}>Drive something worth remembering.</h1>
            <p style={styles.heroDescription}>
              Explore curated vehicles, keep your pickup plan visible, and move from browse to booking in a space that feels luxurious without losing clarity.
            </p>

            <div style={styles.heroActions}>
              <button type="button" style={styles.primaryButton} onClick={() => setQuery("")}>Browse Fleet</button>
              <button type="button" style={styles.secondaryButton} onClick={() => setSelectedVehicle(featuredVehicles[0])}>
                Featured Picks
              </button>
            </div>
          </article>

          <div style={styles.statsPanel}>
            {quickStats.map((stat) => (
              <article key={stat.label} style={styles.statCard}>
                <p style={styles.statValue}>{stat.value}</p>
                <p style={styles.statLabel}>{stat.label}</p>
              </article>
            ))}
          </div>
        </section>

        <section style={styles.contentGrid}>
          <article style={styles.sectionCard}>
            <div style={styles.sectionHeader}>
              <div>
                <h2 style={styles.sectionTitle}>Recommended</h2>
                <p style={styles.sectionMeta}>Curated picks matched to the current theme and booking flow.</p>
              </div>
              <p style={styles.sectionMeta}>{visibleVehicles.length} results</p>
            </div>

            <div style={styles.cardsGrid}>
              {visibleVehicles.map((vehicle) => (
                <article key={vehicle.id} style={styles.vehicleCard}>
                  <div style={{ ...styles.vehicleArt, background: vehicle.tone }}>
                    <div style={styles.vehicleBubble} aria-hidden="true" />
                  </div>

                  <p style={styles.vehicleName}>{vehicle.makeModel}</p>
                  <p style={styles.vehicleLocation}>{vehicle.location}</p>

                  <div style={styles.vehicleMeta}>
                    <span>{`PHP ${vehicle.pricePerDay}/day`}</span>
                    <span style={styles.vehiclePill}>{vehicle.status}</span>
                  </div>

                  <button
                    type="button"
                    style={styles.vehicleButton}
                    onClick={() => {
                      setSelectedVehicle(vehicle);
                      setBookingNote("");
                    }}
                  >
                    Book Car
                  </button>
                </article>
              ))}
            </div>
          </article>

          <aside style={styles.sidebar}>
            <article style={styles.panelDark}>
              <div style={styles.sectionHeader}>
                <div>
                  <h2 style={{ ...styles.sectionTitle, color: "#f8fafc" }}>Recent Activity</h2>
                  <p style={{ ...styles.sectionMeta, color: "#9ca3af" }}>Keep an eye on the latest rental changes.</p>
                </div>
              </div>

              <div style={styles.activityList}>
                {recentActivity.map((item) => (
                  <article key={item.title} style={styles.activityItem}>
                    <p style={styles.activityTitle}>{item.title}</p>
                    <p style={styles.activityDetail}>{item.detail}</p>
                  </article>
                ))}
              </div>
            </article>

            <article style={styles.panelLight}>
              <div style={styles.sectionHeader}>
                <div>
                  <h2 style={styles.sectionTitle}>Pickup Map</h2>
                  <p style={styles.sectionMeta}>Preview the approximate collection area before you reserve.</p>
                </div>
              </div>

              <div style={styles.mapWrap}>
                <MapView points={[]} />
              </div>
            </article>

            <article style={styles.panelLight}>
              <div style={styles.sectionHeader}>
                <div>
                  <h2 style={styles.sectionTitle}>Booking</h2>
                  <p style={styles.sectionMeta}>Reserve the selected vehicle from the dashboard.</p>
                </div>
              </div>

              {bookingNote ? <p style={styles.emptyState}>{bookingNote}</p> : null}

              {selectedVehicle ? (
                <div style={styles.bookingWrap}>
                  <BookingForm car={selectedVehicle} onBooked={handleBooked} />
                </div>
              ) : (
                <p style={styles.emptyState}>Select a vehicle to open the reservation form.</p>
              )}
            </article>
          </aside>
        </section>
      </div>
    </div>
  );
}

export default DashboardPage;
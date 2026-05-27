import { useEffect, useMemo, useState } from "react";

const amendmentStorageKey = "jccr_booking_amendments";

const styles = {
  shell: { display: "grid", gap: "18px" },
  header: { display: "grid", gap: "0.5rem" },
  title: { margin: 0, fontSize: "clamp(1.8rem, 3vw, 2.7rem)", letterSpacing: "-0.04em", color: "#f8fafc" },
  copy: { margin: 0, color: "#cbd5e1", maxWidth: "70ch", lineHeight: 1.7 },
  stats: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "0.75rem" },
  statCard: { padding: "0.875rem", borderRadius: "0.875rem", border: "1px solid rgba(212,175,55,0.18)", background: "rgba(255,255,255,0.03)" },
  statLabel: { margin: 0, fontSize: "0.75rem", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.06em" },
  statValue: { margin: "0.375rem 0 0", fontSize: "1.5rem", fontWeight: 800, color: "#d4af37" },
  layout: { display: "grid", gridTemplateColumns: "minmax(0, 1.25fr) minmax(20rem, 0.75fr)", gap: "1rem" },
  panel: { padding: "1.125rem", borderRadius: "1.125rem", border: "1px solid rgba(212,175,55,0.16)", background: "linear-gradient(180deg, rgba(14,14,14,0.95), rgba(8,8,8,0.9))" },
  sectionTitle: { margin: 0, fontSize: "1rem", fontWeight: 800, color: "#f8fafc" },
  list: { display: "grid", gap: "0.625rem", marginTop: "0.75rem" },
  card: { padding: "0.875rem", borderRadius: "0.875rem", border: "1px solid rgba(212,175,55,0.16)", background: "rgba(255,255,255,0.03)", textAlign: "left" },
  row: { display: "flex", justifyContent: "space-between", gap: "0.625rem", alignItems: "center" },
  muted: { margin: "0.375rem 0 0", color: "#9ca3af", fontSize: "0.8125rem" },
  pill: { padding: "0.25rem 0.5rem", borderRadius: "999px", fontSize: "0.6875rem", fontWeight: 700, border: "1px solid rgba(212,175,55,0.2)", color: "#f8fafc" },
  pending: { background: "rgba(212,175,55,0.12)", color: "#d4af37" },
  approved: { background: "rgba(34,197,94,0.12)", color: "#86efac" },
  rejected: { background: "rgba(239,68,68,0.12)", color: "#fca5a5" },
  actionRow: { display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "10px" },
  button: { padding: "8px 10px", borderRadius: "10px", border: "1px solid rgba(212,175,55,0.2)", background: "rgba(255,255,255,0.03)", color: "#f8fafc", cursor: "pointer", fontWeight: 700 }
};

function readAmendments() {
  try {
    const raw = localStorage.getItem(amendmentStorageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAmendments(items) {
  localStorage.setItem(amendmentStorageKey, JSON.stringify(items));
}

function bookingPhase(booking) {
  const today = new Date();
  const start = booking.startDate ? new Date(booking.startDate) : null;
  const end = booking.endDate ? new Date(booking.endDate) : null;

  if (!start || !end) return "Scheduled";
  if (today < start) return "Upcoming";
  if (today > end) return "Completed";
  return "Active";
}

function badgeStyleByStatus(status) {
  if (status === "APPROVED") return { ...styles.pill, ...styles.approved };
  if (status === "REJECTED") return { ...styles.pill, ...styles.rejected };
  return { ...styles.pill, ...styles.pending };
}

export default function LivePickupsPage({ userRole = "CAR_OWNER", userEmail, refreshTick = 0 }) {
  const [bookings, setBookings] = useState([]);
  const [amendments, setAmendments] = useState([]);
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 900 : false);

  const canManage = userRole === "CAR_OWNER" || userRole === "ADMINISTRATOR";

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!canManage) return;

    const query = new URLSearchParams();
    query.set("pendingOnly", "false");
    if (userRole === "CAR_OWNER" && userEmail) {
      query.set("ownerEmail", userEmail);
    }

    fetch(`/api/rental/bookings?${query.toString()}`)
      .then((response) => response.json())
      .then((data) => setBookings(Array.isArray(data) ? data : []))
      .catch(() => setBookings([]));
  }, [canManage, userEmail, userRole, refreshTick]);

  useEffect(() => {
    setAmendments(readAmendments());
  }, []);

  const activePickups = useMemo(() => {
    return bookings.filter((booking) => booking.status === "APPROVED" && bookingPhase(booking) === "Active");
  }, [bookings]);

  const upcomingPickups = useMemo(() => {
    return bookings.filter((booking) => booking.status === "APPROVED" && bookingPhase(booking) === "Upcoming");
  }, [bookings]);

  const pendingAmendments = useMemo(() => amendments.filter((item) => item.status === "PENDING"), [amendments]);

  const updateAmendmentStatus = (requestId, status) => {
    const next = amendments.map((item) => (item.requestId === requestId ? { ...item, status, reviewedAt: new Date().toISOString() } : item));
    setAmendments(next);
    saveAmendments(next);
  };

  if (!canManage) {
    return (
      <section style={styles.shell}>
        <header style={styles.header}>
          <h1 style={styles.title}>Live Pickups</h1>
          <p style={styles.copy}>Only Car Owner and Administrator accounts can access live pickup management.</p>
        </header>
      </section>
    );
  }

  return (
    <section style={styles.shell}>
      <header style={styles.header}>
        <h1 style={styles.title}>Live Pickup Management</h1>
        <p style={styles.copy}>Monitor active pickups, track upcoming approved reservations, and review customer booking amendment requests.</p>
      </header>

      <div style={{ ...styles.stats, gridTemplateColumns: isMobile ? "1fr" : styles.stats.gridTemplateColumns }}>
        <article style={styles.statCard}>
          <p style={styles.statLabel}>Active Pickups</p>
          <p style={styles.statValue}>{activePickups.length}</p>
        </article>
        <article style={styles.statCard}>
          <p style={styles.statLabel}>Upcoming Pickups</p>
          <p style={styles.statValue}>{upcomingPickups.length}</p>
        </article>
        <article style={styles.statCard}>
          <p style={styles.statLabel}>Pending Amendments</p>
          <p style={styles.statValue}>{pendingAmendments.length}</p>
        </article>
      </div>

      <div style={{ ...styles.layout, gridTemplateColumns: isMobile ? "1fr" : styles.layout.gridTemplateColumns }}>
        <article style={styles.panel}>
          <h2 style={styles.sectionTitle}>Approved Pickup Timeline</h2>
          <div style={styles.list}>
            {[...activePickups, ...upcomingPickups].map((booking) => (
              <div key={booking.bookingId} style={styles.card}>
                <div style={styles.row}>
                  <strong>Booking #{booking.bookingId}</strong>
                  <span style={badgeStyleByStatus(booking.status)}>{bookingPhase(booking)}</span>
                </div>
                <p style={styles.muted}>Car #{booking.carId} | {booking.renterEmail}</p>
                <p style={styles.muted}>{booking.startDate} to {booking.endDate}</p>
              </div>
            ))}
            {activePickups.length + upcomingPickups.length === 0 ? <p style={styles.muted}>No approved pickups available yet.</p> : null}
          </div>
        </article>

        <article style={styles.panel}>
          <h2 style={styles.sectionTitle}>Amendment Requests</h2>
          <div style={styles.list}>
            {amendments.map((request) => (
              <div key={request.requestId} style={styles.card}>
                <div style={styles.row}>
                  <strong>Request #{request.requestId}</strong>
                  <span style={badgeStyleByStatus(request.status)}>{request.status}</span>
                </div>
                <p style={styles.muted}>Booking #{request.bookingId} | {request.renterEmail}</p>
                <p style={styles.muted}>Change: {request.currentStartDate} - {request.currentEndDate} to {request.newStartDate} - {request.newEndDate}</p>
                {request.reason ? <p style={styles.muted}>Reason: {request.reason}</p> : null}
                {request.status === "PENDING" ? (
                  <div style={styles.actionRow}>
                    <button type="button" style={styles.button} onClick={() => updateAmendmentStatus(request.requestId, "APPROVED")}>Approve</button>
                    <button type="button" style={styles.button} onClick={() => updateAmendmentStatus(request.requestId, "REJECTED")}>Reject</button>
                  </div>
                ) : null}
              </div>
            ))}
            {amendments.length === 0 ? <p style={styles.muted}>No amendment requests submitted yet.</p> : null}
          </div>
        </article>
      </div>
    </section>
  );
}

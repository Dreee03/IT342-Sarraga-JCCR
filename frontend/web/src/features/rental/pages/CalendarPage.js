import { useEffect, useMemo, useState } from "react";

const monthGrid = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30
];

const styles = {
  shell: { display: "grid", gap: "18px" },
  header: { display: "grid", gap: "8px" },
  title: { margin: 0, fontSize: "clamp(1.8rem, 3vw, 2.7rem)", letterSpacing: "-0.04em", color: "#f8fafc" },
  copy: { margin: 0, color: "#cbd5e1", maxWidth: "64ch", lineHeight: 1.7 },
  layout: { display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(320px, 0.8fr)", gap: "18px" },
  panel: { padding: "22px", borderRadius: "24px", border: "1px solid rgba(212, 175, 55, 0.16)", background: "linear-gradient(180deg, rgba(255,255,255,0.97), rgba(245,245,245,0.95))", boxShadow: "0 20px 54px rgba(0, 0, 0, 0.16)" },
  grid: { display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "8px" },
  cell: { minHeight: "58px", padding: "10px", borderRadius: "14px", border: "1px solid rgba(212, 175, 55, 0.16)", background: "rgba(255, 255, 255, 0.85)", color: "#111111", display: "grid", alignContent: "start" },
  cellHeader: { fontSize: "12px", color: "#6b7280", fontWeight: 800 },
  day: { fontWeight: 800, fontSize: "15px" },
  eventPanel: { display: "grid", gap: "12px" },
  event: { padding: "16px", borderRadius: "18px", border: "1px solid rgba(212, 175, 55, 0.18)", background: "rgba(255, 255, 255, 0.8)" },
  eventTitle: { margin: 0, fontWeight: 800, color: "#111111" },
  eventText: { margin: "6px 0 0", color: "#4b5563" },
  eventMeta: { margin: "10px 0 0", fontSize: "12px", color: "#9ca3af", display: "grid", gap: "4px" },
  statusBadge: { display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: 700, width: "fit-content" },
  statusPending: { background: "rgba(212,175,55,0.12)", color: "#d4af37" },
  statusApproved: { background: "rgba(34,197,94,0.12)", color: "#86efac" },
  statusRejected: { background: "rgba(239,68,68,0.12)", color: "#fca5a5" },
  meta: { margin: 0, color: "#9ca3af", fontSize: "13px" },
  pill: { display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 10px", borderRadius: "999px", border: "1px solid rgba(212,175,55,0.18)", background: "rgba(212,175,55,0.08)", color: "#f8fafc", fontSize: "12px", fontWeight: 700 },
  modalBackdrop: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", display: "grid", placeItems: "center", padding: "20px", zIndex: 40 },
  modal: { width: "min(100%, 520px)", borderRadius: "24px", border: "1px solid rgba(212,175,55,0.18)", background: "linear-gradient(180deg, rgba(12,12,12,0.98), rgba(7,7,7,0.94))", boxShadow: "0 28px 80px rgba(0,0,0,0.6)", padding: "22px" },
  modalSection: { display: "grid", gap: "10px", marginBottom: "16px", paddingBottom: "16px", borderBottom: "1px solid rgba(212,175,55,0.12)" },
  modalLabel: { fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.05em", color: "#a8a89c", fontWeight: 700 },
  modalValue: { fontSize: "14px", fontWeight: 600, color: "#f8fafc" },
  modalActions: { display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "16px" },
  actionButton: { padding: "10px 14px", borderRadius: "999px", border: "1px solid rgba(212,175,55,0.18)", background: "rgba(255,255,255,0.04)", color: "#f8fafc", fontWeight: 700, cursor: "pointer" },
  approveButton: { background: "linear-gradient(135deg, #d4af37, #b58c1d)", color: "#111111", border: "none" }
};

function CalendarPage({ userEmail, userRole = "CUSTOMER", refreshTick = 0 }) {
  const [bookings, setBookings] = useState([]);
  const [activeBooking, setActiveBooking] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 900 : false);

  const canManage = userRole === "CAR_OWNER" || userRole === "ADMINISTRATOR";

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!canManage) {
      setBookings([]);
      return undefined;
    }

    let isMounted = true;
    const query = new URLSearchParams();
    if (userRole === "CAR_OWNER" && userEmail) {
      query.set("ownerEmail", userEmail);
      query.set("pendingOnly", "false");
    } else {
      query.set("pendingOnly", "false");
    }

    fetch(`/api/rental/bookings?${query.toString()}`)
      .then((response) => response.json())
      .then((data) => {
        if (isMounted) {
          setBookings(Array.isArray(data) ? data : []);
        }
      })
      .catch(() => {
        if (isMounted) {
          setBookings([]);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [canManage, userEmail, userRole, refreshTick]);

  const bookingByDay = useMemo(() => {
    return bookings.reduce((accumulator, booking) => {
      if (booking.startDate) {
        const day = String(new Date(booking.startDate).getDate()).padStart(2, "0");
        accumulator[day] = booking;
      }
      return accumulator;
    }, {});
  }, [bookings]);

  const updateBooking = async (bookingId, action) => {
    const response = await fetch(`/api/rental/bookings/${bookingId}/${action}`, { method: "POST" });
    if (!response.ok) {
      throw new Error(`Unable to ${action} booking.`);
    }

    const data = await response.json();
    setFeedback(`Booking ${action}d successfully.`);
    setBookings((current) => current.map((booking) => (booking.bookingId === data.bookingId ? data : booking)));
    setActiveBooking(null);
  };

  if (!canManage) {
    return (
      <section style={styles.shell}>
        <header style={styles.header}>
          <h1 style={styles.title}>Reservation Calendar</h1>
          <p style={styles.copy}>Calendar access is restricted to Car Owner and Administrator roles.</p>
        </header>
      </section>
    );
  }

  return (
    <section style={styles.shell}>
      <header style={styles.header}>
        <h1 style={styles.title}>Reservation Calendar</h1>
        <p style={styles.copy}>
          {userRole === "CAR_OWNER"
            ? "Review pending reservations for your vehicles, then approve or disapprove from the schedule."
            : "Review the reservation schedule and audit approval status across vehicles."}
        </p>
      </header>

      {feedback ? <p style={styles.pill}>{feedback}</p> : null}

      <div style={{ ...styles.layout, gridTemplateColumns: isMobile ? "1fr" : styles.layout.gridTemplateColumns }}>
        <article style={styles.panel}>
          <div style={styles.grid}>
            {monthGrid.map((entry, index) => (
              <button
                key={`${entry}-${index}`}
                type="button"
                style={{
                  ...styles.cell,
                  cursor: typeof entry === "number" && bookingByDay[String(entry).padStart(2, "0")] ? "pointer" : "default",
                  background:
                    typeof entry === "number" && bookingByDay[String(entry).padStart(2, "0")]
                      ? "rgba(212,175,55,0.08)"
                      : styles.cell.background
                }}
                onClick={() => {
                  if (typeof entry === "number") {
                    const booking = bookingByDay[String(entry).padStart(2, "0")];
                    if (booking) {
                      setActiveBooking(booking);
                    }
                  }
                }}
              >
                {typeof entry === "string" ? (
                  <span style={styles.cellHeader}>{entry}</span>
                ) : (
                  <>
                    <span style={styles.day}>{entry}</span>
                    {bookingByDay[String(entry).padStart(2, "0")] ? (
                      <span style={{ fontSize: "11px", color: "#d4af37", fontWeight: 700 }}>
                        {bookingByDay[String(entry).padStart(2, "0")].status || "PENDING"}
                      </span>
                    ) : null}
                  </>
                )}
              </button>
            ))}
          </div>
        </article>

        <article style={styles.panel}>
          <div style={styles.eventPanel}>
            {bookings.filter((booking) => booking.status === "APPROVED").length === 0 ? (
              <p style={{ ...styles.meta, marginTop: 14 }}>No approved bookings to display.</p>
            ) : (
              bookings.filter((booking) => booking.status === "APPROVED").map((booking) => (
                <button key={booking.bookingId} type="button" style={{ ...styles.event, textAlign: "left", cursor: "pointer" }} onClick={() => setActiveBooking(booking)}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "10px" }}>
                    <div>
                      <h2 style={styles.eventTitle}>Car #{booking.carId}</h2>
                      <p style={styles.eventText}>{booking.startDate} - {booking.endDate || "TBD"}</p>
                    </div>
                    <span style={{ ...styles.statusBadge, ...(booking.status === "PENDING" ? styles.statusPending : booking.status === "APPROVED" ? styles.statusApproved : styles.statusRejected) }}>
                      {booking.status || "PENDING"}
                    </span>
                  </div>
                  {booking.renterEmail && <p style={styles.eventMeta}>📧 {booking.renterEmail}</p>}
                </button>
              ))
            )}
          </div>
          <p style={{ ...styles.meta, marginTop: 14 }}>Click a booking to view full details and manage approvals.</p>
        </article>
      </div>

      {activeBooking ? (
        <div style={styles.modalBackdrop} onClick={() => setActiveBooking(null)} role="presentation">
          <div style={styles.modal} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
            <h2 style={{ marginTop: 0, marginBottom: "16px", color: "#f8fafc", fontSize: "18px" }}>Booking Details</h2>
            
            <div style={styles.modalSection}>
              <div style={styles.modalLabel}>Status</div>
              <span style={{ ...styles.statusBadge, ...( activeBooking.status === "PENDING" ? styles.statusPending : activeBooking.status === "APPROVED" ? styles.statusApproved : styles.statusRejected) }}>
                {activeBooking.status || "PENDING"}
              </span>
            </div>

            <div style={styles.modalSection}>
              <div style={styles.modalLabel}>Booking ID</div>
              <div style={styles.modalValue}>#{activeBooking.bookingId}</div>
            </div>

            <div style={styles.modalSection}>
              <div style={styles.modalLabel}>Vehicle</div>
              <div style={styles.modalValue}>Car #{activeBooking.carId}</div>
            </div>

            <div style={styles.modalSection}>
              <div style={styles.modalLabel}>Customer Email</div>
              <div style={styles.modalValue}>{activeBooking.renterEmail || "Not provided"}</div>
            </div>

            <div style={styles.modalSection}>
              <div style={styles.modalLabel}>Rental Period</div>
              <div style={styles.modalValue}>{activeBooking.startDate}</div>
              {activeBooking.endDate && <div style={{ ...styles.modalValue, fontSize: "13px", color: "#cbd5e1", marginTop: "4px" }}>to {activeBooking.endDate}</div>}
            </div>

            {activeBooking.notes && (
              <div style={styles.modalSection}>
                <div style={styles.modalLabel}>Notes</div>
                <div style={styles.modalValue}>{activeBooking.notes}</div>
              </div>
            )}

            <div style={styles.modalActions}>
              {activeBooking.status === "PENDING" ? (
                <>
                  <button type="button" style={{ ...styles.actionButton, ...styles.approveButton }} onClick={() => updateBooking(activeBooking.bookingId, "approve")}>
                    ✓ Approve
                  </button>
                  <button type="button" style={styles.actionButton} onClick={() => updateBooking(activeBooking.bookingId, "reject")}>
                    ✗ Reject
                  </button>
                </>
              ) : null}
              <button type="button" style={styles.actionButton} onClick={() => setActiveBooking(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default CalendarPage;
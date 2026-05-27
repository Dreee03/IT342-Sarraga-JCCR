import { useEffect, useMemo, useState } from "react";
import AddCar from "../../../components/AddCar";
import ConfirmModal from "../../../components/ConfirmModal";

const styles = {
  shell: {
    display: "grid",
    gap: "18px"
  },
  header: {
    display: "grid",
    gap: "8px"
  },
  title: {
    margin: 0,
    fontSize: "clamp(1.8rem, 3vw, 2.7rem)",
    letterSpacing: "-0.04em",
    color: "#f8fafc"
  },
  copy: {
    margin: 0,
    color: "#cbd5e1",
    maxWidth: "70ch",
    lineHeight: 1.7
  },
  layout: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) minmax(320px, 0.86fr)",
    gap: "18px"
  },
  panel: {
    padding: "22px",
    borderRadius: "24px",
    border: "1px solid rgba(212, 175, 55, 0.18)",
    background: "linear-gradient(180deg, rgba(14,14,14,0.96), rgba(8,8,8,0.92))",
    boxShadow: "0 20px 54px rgba(0, 0, 0, 0.28)"
  },
  lightPanel: {
    padding: "22px",
    borderRadius: "24px",
    border: "1px solid rgba(212, 175, 55, 0.14)",
    background: "linear-gradient(180deg, rgba(255,255,255,0.97), rgba(245,245,245,0.95))",
    boxShadow: "0 20px 54px rgba(0, 0, 0, 0.16)"
  },
  statRow: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "12px"
  },
  statCard: {
    padding: "14px",
    borderRadius: "14px",
    border: "1px solid rgba(212,175,55,0.16)",
    background: "rgba(255,255,255,0.04)"
  },
  statLabel: {
    margin: 0,
    fontSize: "12px",
    color: "#9ca3af",
    textTransform: "uppercase",
    letterSpacing: "0.06em"
  },
  statValue: {
    margin: "6px 0 0",
    fontSize: "24px",
    fontWeight: 800,
    color: "#d4af37"
  },
  grid: {
    display: "grid",
    gap: "12px",
    marginTop: "14px"
  },
  carCard: {
    padding: "16px",
    borderRadius: "18px",
    border: "1px solid rgba(212,175,55,0.16)",
    background: "rgba(255,255,255,0.03)"
  },
  carTitle: {
    margin: 0,
    fontSize: "16px",
    fontWeight: 800,
    color: "#f8fafc"
  },
  carMeta: {
    margin: "6px 0 0",
    color: "#cbd5e1",
    fontSize: "13px",
    lineHeight: 1.6
  },
  carImage: {
    height: "160px",
    borderRadius: "14px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    border: "1px solid rgba(212,175,55,0.18)",
    marginBottom: "12px",
    display: "grid",
    placeItems: "center"
  },
  carImageFallback: {
    fontSize: "32px",
    fontWeight: 900,
    color: "#f8fafc",
    textShadow: "0 3px 12px rgba(0,0,0,0.3)"
  },
};

function emptyForm(ownerEmail = "") {
  return {
    ownerEmail,
    makeModel: "",
    description: "",
    imageDataUrl: "",
    pricePerDay: "",
    vehicleType: "",
    seaters: "",
    transmission: "",
    latitude: "",
    longitude: ""
  };
}

function normalizeCars(data) {
  return Array.isArray(data) ? data : [];
}

export default function FleetManagementPage({ userEmail, userRole = "CAR_OWNER", refreshTick = 0 }) {
  const [cars, setCars] = useState([]);
  const [formData, setFormData] = useState(() => emptyForm(userEmail || ""));
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const [editingCarId, setEditingCarId] = useState(null);
  const [pendingBookings, setPendingBookings] = useState([]);
  const [bookingActionLoading, setBookingActionLoading] = useState(false);
  const [allBookings, setAllBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmTarget, setConfirmTarget] = useState(null);
  const [confirmMessage, setConfirmMessage] = useState("");
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 900 : false);

  const canManageFleet = userRole === "CAR_OWNER" || userRole === "ADMINISTRATOR";

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    setFormData((current) => ({
      ...current,
      ownerEmail: current.ownerEmail || userEmail || ""
    }));
  }, [userEmail]);

  useEffect(() => {
    if (!canManageFleet) {
      setCars([]);
      setLoading(false);
      return undefined;
    }

    let cancelled = false;

    async function loadCars() {
      setLoading(true);
      setFeedback({ type: "", message: "" });

      try {
        const response = await fetch("/api/rental/cars");
        const data = await response.json().catch(() => []);

        if (!response.ok) {
          throw new Error(data.message || "Failed to load vehicles.");
        }

        if (!cancelled) {
          setCars(normalizeCars(data));
        }
      } catch (error) {
        if (!cancelled) {
          setCars([]);
          setFeedback({ type: "error", message: error.message || "Unable to load vehicles." });
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCars();

    return () => {
      cancelled = true;
    };
  }, [canManageFleet]);

  useEffect(() => {
    if (!canManageFleet || !userEmail) {
      setPendingBookings([]);
      return;
    }

    let cancelled = false;

    async function loadPending() {
      try {
        const resp = await fetch(`/api/rental/bookings?ownerEmail=${encodeURIComponent(userEmail)}&pendingOnly=true`);
        const data = await resp.json().catch(() => []);
        if (!cancelled) setPendingBookings(Array.isArray(data) ? data : []);
      } catch (err) {
        if (!cancelled) setPendingBookings([]);
      }
    }

    async function loadAll() {
      try {
        const resp = await fetch(`/api/rental/bookings?ownerEmail=${encodeURIComponent(userEmail)}`);
        const data = await resp.json().catch(() => []);
        if (!cancelled) setAllBookings(Array.isArray(data) ? data : []);
      } catch (err) {
        if (!cancelled) setAllBookings([]);
      }
    }

    loadPending();
    loadAll();

    return () => { cancelled = true; };
  }, [canManageFleet, userEmail, refreshTick]);

  const stats = useMemo(() => {
    return {
      total: cars.length,
      ownerCount: new Set(cars.map((car) => car.ownerEmail).filter(Boolean)).size,
      averagePrice:
        cars.length === 0
          ? "0"
          : Math.round(cars.reduce((sum, car) => sum + Number(car.pricePerDay || 0), 0) / cars.length).toString()
    };
  }, [cars]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback({ type: "", message: "" });

    try {
      const payload = {
        ownerEmail: formData.ownerEmail.trim().toLowerCase(),
        makeModel: formData.makeModel.trim(),
        description: formData.description.trim(),
        imageDataUrl: formData.imageDataUrl || "",
        pricePerDay: Number(formData.pricePerDay),
        vehicleType: formData.vehicleType || null,
        seaters: formData.seaters === "" ? null : Number(formData.seaters),
        transmission: formData.transmission || null,
        latitude: formData.latitude === "" ? null : Number(formData.latitude),
        longitude: formData.longitude === "" ? null : Number(formData.longitude)
      };

      let response;
      if (editingCarId) {
        response = await fetch(`/api/rental/cars/${editingCarId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      } else {
        response = await fetch("/api/rental/cars", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      }

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Unable to create vehicle record.");
      }

      setFeedback({ type: "success", message: editingCarId ? "Vehicle updated." : "Vehicle saved successfully." });
      setFormData(emptyForm(userRole === "CAR_OWNER" ? userEmail || "" : ""));
      setEditingCarId(null);
      // refresh list
      setCars((cur) => {
        if (editingCarId) {
          return cur.map((c) => (c.id === data.id ? data : c));
        }
        return [data, ...cur];
      });
    } catch (error) {
      setFeedback({ type: "error", message: error.message || "Unable to save vehicle." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (car) => {
    setEditingCarId(car.id);
    setFormData({
      ownerEmail: car.ownerEmail || userEmail || "",
      makeModel: car.makeModel || "",
      description: car.description || "",
        imageDataUrl: car.imageDataUrl || "",
      vehicleType: car.vehicleType || "",
      seaters: car.seaters ?? "",
      transmission: car.transmission || "",
      pricePerDay: car.pricePerDay || "",
      latitude: car.latitude ?? "",
      longitude: car.longitude ?? ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (carId) => {
    setConfirmTarget(carId);
    setConfirmMessage("Delete this vehicle? This action cannot be undone.");
    setConfirmOpen(true);
  };

  const handleImageChange = (imageDataUrl) => {
    setFormData((current) => ({ ...current, imageDataUrl }));
  };

  const performDelete = async (carId) => {
    setConfirmOpen(false);
    setFeedback({ type: "", message: "" });
    try {
      const resp = await fetch(`/api/rental/cars/${carId}`, { method: "DELETE" });
      if (!resp.ok) throw new Error("Failed to delete vehicle");
      setCars((cur) => cur.filter((c) => c.id !== carId));
      setFeedback({ type: "success", message: "Vehicle deleted." });
    } catch (err) {
      setFeedback({ type: "error", message: err.message || "Delete failed" });
    }
    setConfirmTarget(null);
  };

  if (!canManageFleet) {
    return (
      <section style={styles.shell}>
        <header style={styles.header}>
          <h1 style={styles.title}>Fleet Management</h1>
          <p style={styles.copy}>Fleet editing is available to Car Owner and Administrator accounts only.</p>
        </header>
      </section>
    );
  }

  return (
    <section style={styles.shell}>
      <header style={styles.header}>
        <h1 style={styles.title}>Fleet Management</h1>
        <p style={styles.copy}>Create new car listings, review the current fleet, and keep the rental inventory aligned with the backend record store.</p>
      </header>

      <div style={{ ...styles.statRow, gridTemplateColumns: isMobile ? "1fr" : styles.statRow.gridTemplateColumns }}>
        <article style={styles.statCard}>
          <p style={styles.statLabel}>Vehicles</p>
          <p style={styles.statValue}>{stats.total}</p>
        </article>
        <article style={styles.statCard}>
          <p style={styles.statLabel}>Owners</p>
          <p style={styles.statValue}>{stats.ownerCount}</p>
        </article>
        <article style={styles.statCard}>
          <p style={styles.statLabel}>Avg Daily Rate</p>
          <p style={styles.statValue}>PHP {stats.averagePrice}</p>
        </article>
      </div>

      <div style={{ ...styles.layout, gridTemplateColumns: isMobile ? "1fr" : styles.layout.gridTemplateColumns }}>
        <article style={styles.panel}>
          <h2 style={styles.title}>Current Fleet</h2>
          {loading ? <p style={styles.copy}>Loading vehicles...</p> : null}
          {!loading && cars.length === 0 ? <p style={styles.copy}>No vehicles are currently stored in the database.</p> : null}

          <div style={styles.grid}>
            {cars.map((car) => (
              <article key={car.id} style={styles.carCard}>
                <div
                  style={{
                    ...styles.carImage,
                    backgroundImage: car.imageDataUrl
                      ? `url(${car.imageDataUrl})`
                      : "linear-gradient(135deg, rgba(212,175,55,0.18), rgba(255,255,255,0.06))"
                  }}
                >
                  {!car.imageDataUrl ? <span style={styles.carImageFallback}>{(car.makeModel || "C").slice(0, 1).toUpperCase()}</span> : null}
                </div>
                <h3 style={styles.carTitle}>{car.makeModel}</h3>
                <p style={styles.carMeta}>Owner: {car.ownerEmail}</p>
                <p style={styles.carMeta}>Rate: PHP {car.pricePerDay}/day</p>
                <p style={styles.carMeta}>{car.description || "No description provided."}</p>
                <p style={styles.carMeta}>Type: {car.vehicleType || "—"}</p>
                <p style={styles.carMeta}>Seats: {car.seaters ?? "—"}</p>
                <p style={styles.carMeta}>Transmission: {car.transmission || "—"}</p>
                <p style={styles.carMeta}>
                  Coordinates: {car.latitude ?? "-"}, {car.longitude ?? "-"}
                </p>
                <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                  <button onClick={() => handleEdit(car)} style={{ padding: "8px 12px", borderRadius: 8, background: "#d1fae5", border: "none" }}>Edit</button>
                  <button onClick={() => handleDelete(car.id)} style={{ padding: "8px 12px", borderRadius: 8, background: "#fee2e2", border: "none" }}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        </article>
        
        <article style={{ ...styles.panel, marginTop: 18 }}>
          <h2 style={styles.title}>Pending Bookings</h2>
          {pendingBookings.length === 0 ? (
            <p style={styles.copy}>No pending bookings at the moment.</p>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {pendingBookings.map((b) => (
                <div key={b.bookingId} style={{ padding: 12, borderRadius: 12, background: "rgba(255,255,255,0.02)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <strong>{b.renterEmail}</strong>
                      <div style={{ color: "#cbd5e1" }}>{b.startDate} → {b.endDate} • {b.bookingMode}</div>
                      <div style={{ color: "#cbd5e1" }}>Total: PHP {b.totalPrice}</div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        disabled={bookingActionLoading}
                        onClick={async () => {
                          setBookingActionLoading(true);
                          try {
                            const resp = await fetch(`/api/rental/bookings/${b.bookingId}/approve`, { method: "POST" });
                            if (!resp.ok) throw new Error("Failed to approve");
                            setPendingBookings((cur) => cur.filter((x) => x.bookingId !== b.bookingId));
                          } catch (err) {
                            console.error(err);
                          } finally {
                            setBookingActionLoading(false);
                          }
                        }}
                        style={{ padding: "8px 12px", borderRadius: 10, background: "linear-gradient(135deg,#10b981,#059669)", color: "white", border: "none", fontWeight: 700 }}
                      >
                        Approve
                      </button>
                      <button
                        disabled={bookingActionLoading}
                        onClick={async () => {
                          setBookingActionLoading(true);
                          try {
                            const resp = await fetch(`/api/rental/bookings/${b.bookingId}/reject`, { method: "POST" });
                            if (!resp.ok) throw new Error("Failed to reject");
                            setPendingBookings((cur) => cur.filter((x) => x.bookingId !== b.bookingId));
                          } catch (err) {
                            console.error(err);
                          } finally {
                            setBookingActionLoading(false);
                          }
                        }}
                        style={{ padding: "8px 12px", borderRadius: 10, background: "#ef4444", color: "white", border: "none", fontWeight: 700 }}
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <button onClick={() => setSelectedBooking(b)} style={{ padding: "6px 10px", borderRadius: 8, background: "#0ea5a4", color: "white", border: "none" }}>View Details</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>

        <article style={{ ...styles.panel, marginTop: 18 }}>
          <h2 style={styles.title}>All Bookings</h2>
          {allBookings.length === 0 ? (
            <p style={styles.copy}>No bookings found.</p>
          ) : (
            <div style={{ display: "grid", gap: 10 }}>
              {allBookings.map((b) => (
                <div key={b.bookingId} style={{ padding: 10, borderRadius: 10, background: "rgba(255,255,255,0.02)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <strong>{b.renterEmail}</strong>
                    <div style={{ color: "#cbd5e1" }}>{b.startDate} → {b.endDate} • {b.status}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => setSelectedBooking(b)} style={{ padding: "6px 10px", borderRadius: 8, background: "#0ea5a4", color: "white", border: "none" }}>Details</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>
        <aside style={styles.lightPanel}>
          <h2 style={{ ...styles.title, color: "#111111" }}>Add Vehicle</h2>
          <p style={{ ...styles.copy, color: "#4b5563" }}>Submit a new car entry directly to the backend. Car owners should use their own account email; administrators can register on behalf of an owner.</p>

          <AddCar
            formData={formData}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onImageChange={handleImageChange}
            submitting={submitting}
            feedback={feedback}
            editing={Boolean(editingCarId)}
          />
        </aside>
      </div>
      <ConfirmModal
        open={confirmOpen}
        title="Confirm Delete"
        message={confirmMessage}
        onConfirm={() => performDelete(confirmTarget)}
        onCancel={() => { setConfirmOpen(false); setConfirmTarget(null); }}
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />

      {selectedBooking ? (
        <div style={{ position: "fixed", inset: 0, display: "grid", placeItems: "center", background: "rgba(0,0,0,0.6)", zIndex: 60 }}>
          <div style={{ width: "min(820px, 96%)", maxHeight: "90vh", overflow: "auto", padding: 18, borderRadius: 12, background: "#0b1220" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ margin: 0 }}>{selectedBooking.renterEmail} — Booking #{selectedBooking.bookingId}</h3>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setSelectedBooking(null)} style={{ padding: "8px 12px", borderRadius: 8 }}>Close</button>
              </div>
            </div>

            <div style={{ marginTop: 12, display: "grid", gap: 8 }}>
              <div>Dates: <strong>{selectedBooking.startDate} → {selectedBooking.endDate}</strong></div>
              <div>Times: <strong>{selectedBooking.startTime ?? "09:00"} → {selectedBooking.endTime ?? "17:00"}</strong></div>
              <div>Mode: <strong>{selectedBooking.bookingMode}</strong></div>
              <div>Payment: <strong>{selectedBooking.paymentMethod || "—"} {selectedBooking.paymentPlan ? `(${selectedBooking.paymentPlan})` : ""}</strong></div>
              <div>Mobile: <strong>{selectedBooking.mobileNumber || "—"}</strong></div>
              <div>Identity: <strong>{selectedBooking.identityType || "—"} {selectedBooking.identityFileName ? `(file: ${selectedBooking.identityFileName})` : ""}</strong></div>
              <div>Status: <strong>{selectedBooking.status}</strong></div>
              <div>Total: <strong>PHP {selectedBooking.totalPrice}</strong></div>
            </div>

            {selectedBooking.status === "PENDING" ? (
              <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                <button onClick={async () => {
                  setBookingActionLoading(true);
                  try {
                    const resp = await fetch(`/api/rental/bookings/${selectedBooking.bookingId}/approve`, { method: "POST" });
                    if (!resp.ok) throw new Error("Approve failed");
                    const updated = await resp.json().catch(() => null);
                    setAllBookings((cur) => cur.map((b) => b.bookingId === updated.bookingId ? updated : b));
                    setPendingBookings((cur) => cur.filter((b) => b.bookingId !== updated.bookingId));
                    setSelectedBooking(updated);
                  } catch (err) {
                    console.error(err);
                  } finally { setBookingActionLoading(false); }
                }} style={{ padding: "10px 14px", borderRadius: 8, background: "linear-gradient(135deg,#10b981,#059669)", color: "white", border: "none" }}>Approve</button>

                <button onClick={async () => {
                  setBookingActionLoading(true);
                  try {
                    const resp = await fetch(`/api/rental/bookings/${selectedBooking.bookingId}/reject`, { method: "POST" });
                    if (!resp.ok) throw new Error("Reject failed");
                    const updated = await resp.json().catch(() => null);
                    setAllBookings((cur) => cur.map((b) => b.bookingId === updated.bookingId ? updated : b));
                    setPendingBookings((cur) => cur.filter((b) => b.bookingId !== updated.bookingId));
                    setSelectedBooking(updated);
                  } catch (err) { console.error(err); } finally { setBookingActionLoading(false); }
                }} style={{ padding: "10px 14px", borderRadius: 8, background: "#ef4444", color: "white", border: "none" }}>Decline</button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
import { useEffect, useMemo, useState, useContext } from "react";
import { useLocation } from "react-router-dom";
import AddCar from "../../../components/AddCar";
import BookingForm from "../BookingForm";
import CarList from "../CarList";
import AppContext from "../../../context/AppContext";

const amendmentStorageKey = "jccr_booking_amendments";

const pageStyles = {
  shell: {
    display: "grid",
    gap: "20px"
  },
  header: {
    display: "grid",
    gap: "10px",
    padding: "18px 20px",
    borderRadius: "24px",
    border: "1px solid rgba(212, 175, 55, 0.18)",
    background: "linear-gradient(135deg, rgba(12, 12, 12, 0.98), rgba(22, 22, 22, 0.92))",
    boxShadow: "0 20px 54px rgba(0, 0, 0, 0.24)"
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
    maxWidth: "64ch",
    lineHeight: 1.7
  },
  layout: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.1fr) minmax(320px, 0.9fr)",
    gap: "18px"
  },
  panelStack: {
    display: "grid",
    gap: "14px"
  },
  panel: {
    padding: "22px",
    borderRadius: "24px",
    border: "1px solid rgba(212, 175, 55, 0.18)",
    background: "rgba(10, 10, 10, 0.76)",
    boxShadow: "0 20px 54px rgba(0, 0, 0, 0.28)"
  },
  lightPanel: {
    padding: "22px",
    borderRadius: "24px",
    border: "1px solid rgba(212, 175, 55, 0.16)",
    background: "linear-gradient(180deg, rgba(10,10,10,0.98), rgba(24,24,24,0.95))",
    boxShadow: "0 20px 54px rgba(0, 0, 0, 0.28)",
    color: "#f8fafc"
  },
  detailShell: {
    display: "grid",
    gap: "14px"
  },
  detailBanner: {
    display: "grid",
    gap: "10px",
    padding: "16px",
    borderRadius: "18px",
    background: "linear-gradient(135deg, rgba(212, 175, 55, 0.12), rgba(255, 247, 237, 0.96))",
    border: "1px solid rgba(212, 175, 55, 0.18)"
  },
  detailGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "12px"
  },
  detailCard: {
    display: "grid",
    gap: "6px",
    padding: "14px",
    borderRadius: "16px",
    background: "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.03))",
    border: "1px solid rgba(212, 175, 55, 0.14)",
    color: "#f8fafc"
  },
  detailCardLabel: {
    margin: 0,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    fontSize: "11px",
    fontWeight: 800,
    color: "#d4af37"
  },
  detailCardValue: {
    margin: 0,
    color: "#f8fafc",
    fontWeight: 800,
    lineHeight: 1.35
  },
  detailCardMeta: {
    margin: 0,
    color: "#cbd5e1",
    fontSize: "13px",
    lineHeight: 1.5
  },
  heroPills: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px"
  },
  heroPill: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "7px 10px",
    borderRadius: "999px",
    border: "1px solid rgba(212, 175, 55, 0.18)",
    background: "rgba(255,255,255,0.06)",
    color: "#e5e7eb",
    fontSize: "12px",
    fontWeight: 700
  },
  selectedVehicle: {
    margin: 0,
    padding: "14px 16px",
    borderRadius: "16px",
    background: "rgba(212, 175, 55, 0.12)",
    border: "1px solid rgba(212, 175, 55, 0.2)",
    color: "#f8fafc",
    fontWeight: 700
  },
  meta: {
    margin: "6px 0 0",
    color: "#d1d5db",
    fontSize: "13px"
  },
  form: {
    display: "grid",
    gap: "10px",
    marginTop: "16px",
    padding: "14px",
    borderRadius: "14px",
    border: "1px solid rgba(212, 175, 55, 0.18)",
    background: "rgba(255, 255, 255, 0.03)"
  },
  input: {
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1px solid rgba(212, 175, 55, 0.24)",
    background: "rgba(255,255,255,0.05)",
    color: "#f8fafc"
  },
  button: {
    padding: "10px 14px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 800,
    cursor: "pointer"
  }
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

function emptyCarForm(ownerEmail = "") {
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

function BookingPage({ userEmail: propUserEmail, userRole = "CUSTOMER", bookingMode = "RESERVATION", selectedVehicle, bookingNote, activeBooking, onSelectVehicle, onBooked }) {
  const [newStartDate, setNewStartDate] = useState("");
  const [newEndDate, setNewEndDate] = useState("");
  const [amendmentReason, setAmendmentReason] = useState("");
  const [amendmentFeedback, setAmendmentFeedback] = useState("");
  const [queue, setQueue] = useState([]);
  const [selectedQueueItem, setSelectedQueueItem] = useState(null);
  const [queueFeedback, setQueueFeedback] = useState("");
  const [panelMode, setPanelMode] = useState("booking");
  const [carFormData, setCarFormData] = useState(() => emptyCarForm("") );
  const [carSaving, setCarSaving] = useState(false);
  const [carFeedback, setCarFeedback] = useState({ type: "", message: "" });
  const [editingCarId, setEditingCarId] = useState(null);
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 900 : false);
  const { cars, refreshCars } = useContext(AppContext);
  const location = useLocation();
  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const carIdFromUrl = params.get("carId");

  const chosenVehicle = useMemo(() => {
    if (selectedVehicle) return selectedVehicle;
    if (carIdFromUrl && Array.isArray(cars)) return cars.find((c) => String(c.carId ?? c.id) === String(carIdFromUrl));
    return null;
  }, [selectedVehicle, carIdFromUrl, cars]);

  const userEmail = propUserEmail || (typeof window !== "undefined" ? localStorage.getItem("jccr_userEmail") : undefined);
  const normalizedRole = String(userRole || (typeof window !== "undefined" ? localStorage.getItem("jccr_userRole") : "CUSTOMER")).toUpperCase();
  const canManageBookings = normalizedRole === "CAR_OWNER" || normalizedRole === "ADMINISTRATOR";
  const canBookAsCustomer = normalizedRole === "CUSTOMER" && Boolean(userEmail);
  const pageModeLabel = canManageBookings ? "Owner workspace" : "Customer booking";
  const pageNote = canManageBookings
    ? "Review pending requests, approve or decline them, and keep fleet changes in the same space."
    : "Select a vehicle, fill in the booking details, and confirm the reservation from a single page.";
  const pagePills = canManageBookings
    ? ["Approve requests faster", "Fleet changes in one place", "Clean booking details"]
    : ["Fast booking flow", "Clear trip summary", "Matched to the theme"];

  useEffect(() => {
    if (!canManageBookings) {
      setPanelMode("booking");
      return;
    }

    setCarFormData((current) => ({
      ...current,
      ownerEmail: current.ownerEmail || userEmail || ""
    }));
  }, [canManageBookings, userEmail]);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!canManageBookings) {
      setQueue([]);
      return undefined;
    }

    let mounted = true;
    const query = new URLSearchParams();
    if (normalizedRole === "CAR_OWNER" && userEmail) {
      query.set("ownerEmail", userEmail);
      query.set("pendingOnly", "true");
    } else {
      query.set("pendingOnly", "true");
    }

    fetch(`/api/rental/bookings?${query.toString()}`)
      .then((response) => response.json())
      .then((data) => {
        if (mounted) {
          setQueue(Array.isArray(data) ? data : []);
          setSelectedQueueItem((current) => current && data.some((item) => item.bookingId === current.bookingId) ? current : (Array.isArray(data) && data[0] ? data[0] : null));
        }
      })
      .catch(() => {
        if (mounted) {
          setQueue([]);
        }
      });

    return () => {
      mounted = false;
    };
  }, [canManageBookings, normalizedRole, userEmail]);

  const canRequestAmendment = useMemo(() => {
    if (!activeBooking || !userEmail) return false;
    return (activeBooking.renterEmail || "").toLowerCase() === userEmail.toLowerCase();
  }, [activeBooking, userEmail]);

  const submitAmendment = (event) => {
    event.preventDefault();
    if (!activeBooking?.bookingId) {
      setAmendmentFeedback("No active booking is available for amendment.");
      return;
    }
    if (!newStartDate || !newEndDate) {
      setAmendmentFeedback("Please provide the new start and end dates.");
      return;
    }
    if (newEndDate < newStartDate) {
      setAmendmentFeedback("New end date must be later than or equal to new start date.");
      return;
    }

    const next = [
      ...readAmendments(),
      {
        requestId: Date.now(),
        bookingId: activeBooking.bookingId,
        renterEmail: activeBooking.renterEmail,
        currentStartDate: activeBooking.startDate,
        currentEndDate: activeBooking.endDate,
        newStartDate,
        newEndDate,
        reason: amendmentReason.trim(),
        status: "PENDING",
        createdAt: new Date().toISOString()
      }
    ];

    localStorage.setItem(amendmentStorageKey, JSON.stringify(next));
    setAmendmentFeedback("Amendment request submitted. Car owner/admin can now review it in Live Pickups.");
    setNewStartDate("");
    setNewEndDate("");
    setAmendmentReason("");
  };

  const handleCarInput = (event) => {
    const { name, value } = event.target;
    setCarFormData((current) => ({ ...current, [name]: value }));
  };

  const handleCarImage = (imageDataUrl) => {
    setCarFormData((current) => ({ ...current, imageDataUrl }));
  };

  const submitCar = async (event) => {
    event.preventDefault();
    setCarSaving(true);
    setCarFeedback({ type: "", message: "" });

    try {
      const payload = {
        ownerEmail: carFormData.ownerEmail.trim().toLowerCase(),
        makeModel: carFormData.makeModel.trim(),
        description: carFormData.description.trim(),
        imageDataUrl: carFormData.imageDataUrl || "",
        pricePerDay: Number(carFormData.pricePerDay),
        vehicleType: carFormData.vehicleType || null,
        seaters: carFormData.seaters === "" ? null : Number(carFormData.seaters),
        transmission: carFormData.transmission || null,
        latitude: carFormData.latitude === "" ? null : Number(carFormData.latitude),
        longitude: carFormData.longitude === "" ? null : Number(carFormData.longitude)
      };

      const response = await fetch(editingCarId ? `/api/rental/cars/${editingCarId}` : "/api/rental/cars", {
        method: editingCarId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Unable to save vehicle.");
      }

      setCarFeedback({ type: "success", message: editingCarId ? "Vehicle updated successfully." : "Vehicle saved successfully." });
      setCarFormData(emptyCarForm(userEmail || ""));
      setEditingCarId(null);
      await refreshCars?.();
      setPanelMode("booking");
    } catch (error) {
      setCarFeedback({ type: "error", message: error.message || "Unable to save vehicle." });
    } finally {
      setCarSaving(false);
    }
  };

  const startEditCar = (car) => {
    setEditingCarId(car.id || car.carId || null);
    setCarFormData({
      ownerEmail: car.ownerEmail || userEmail || "",
      makeModel: car.makeModel || "",
      description: car.description || "",
      imageDataUrl: car.imageDataUrl || "",
      pricePerDay: car.pricePerDay ?? "",
      vehicleType: car.vehicleType || "",
      seaters: car.seaters ?? "",
      transmission: car.transmission || "",
      latitude: car.latitude ?? "",
      longitude: car.longitude ?? ""
    });
    setPanelMode("add-car");
  };

  const deleteCar = async (car) => {
    const carId = car.id || car.carId;
    if (!carId) return;
    const confirmed = window.confirm(`Delete ${car.makeModel || "this vehicle"}?`);
    if (!confirmed) return;
    try {
      const response = await fetch(`/api/rental/cars/${carId}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Unable to delete vehicle.");
      await refreshCars?.();
    } catch (error) {
      setCarFeedback({ type: "error", message: error.message || "Unable to delete vehicle." });
    }
  };

  const updateQueueBooking = async (bookingId, action) => {
    const response = await fetch(`/api/rental/bookings/${bookingId}/${action}`, { method: "POST" });
    if (!response.ok) {
      throw new Error(`Unable to ${action} booking.`);
    }

    const data = await response.json();
    setQueueFeedback(`Booking ${action}d successfully.`);
    setQueue((current) => current.map((item) => (item.bookingId === data.bookingId ? data : item)));
    setSelectedQueueItem(data);
  };

  return (
    <section style={pageStyles.shell}>
      <header style={pageStyles.header}>
        <p style={{ ...pageStyles.meta, margin: 0, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 800, color: "#d4af37" }}>{pageModeLabel}</p>
        <h1 style={pageStyles.title}>Booking Center</h1>
        <p style={pageStyles.copy}>{pageNote}</p>
        <div style={pageStyles.heroPills}>
          {pagePills.map((pill) => (
            <span key={pill} style={pageStyles.heroPill}>{pill}</span>
          ))}
        </div>
      </header>

      <div style={{ ...pageStyles.layout, gridTemplateColumns: isMobile ? "1fr" : pageStyles.layout.gridTemplateColumns }}>
        <article style={pageStyles.panel}>
          <CarList onBook={onSelectVehicle} userRole={normalizedRole} onEditCar={startEditCar} onDeleteCar={deleteCar} />
        </article>

        <aside style={pageStyles.lightPanel}>
          {canManageBookings ? (
            <div style={pageStyles.panelStack}>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => setPanelMode("booking")}
                  style={{ ...pageStyles.button, background: panelMode === "booking" ? "linear-gradient(135deg, #d4af37, #b58c1d)" : "#e5e7eb", color: panelMode === "booking" ? "#111111" : "#111827" }}
                >
                  Booking Center
                </button>
                <button
                  type="button"
                  onClick={() => setPanelMode("add-car")}
                  style={{ ...pageStyles.button, background: panelMode === "add-car" ? "linear-gradient(135deg, #d4af37, #b58c1d)" : "#e5e7eb", color: panelMode === "add-car" ? "#111111" : "#111827" }}
                >
                  Next: Add Vehicle
                </button>
              </div>

              {panelMode === "add-car" ? (
                <div style={pageStyles.detailShell}>
                  <div style={pageStyles.ownerHero}>
                    <div style={pageStyles.queueTopRow}>
                      <div>
                        <p style={{ ...pageStyles.detailCardLabel, color: "#fde68a" }}>Fleet workspace</p>
                        <strong style={{ ...pageStyles.detailCardValue, color: "#f8fafc" }}>Add vehicle listing</strong>
                      </div>
                      <span style={pageStyles.queueStatus}>Owner only</span>
                    </div>
                    <p style={pageStyles.ownerHeroCopy}>Create a new car listing from the booking center, then return to bookings once it is saved.</p>
                  </div>
                  <AddCar
                    formData={carFormData}
                    onChange={handleCarInput}
                    onSubmit={submitCar}
                    onImageChange={handleCarImage}
                    submitting={carSaving}
                    feedback={carFeedback}
                    editing={false}
                  />
                </div>
              ) : (
                <div style={pageStyles.detailShell}>
                  <div style={pageStyles.ownerHero}>
                    <p style={pageStyles.detailCardLabel}>Current selection</p>
                    <div style={{ display: "grid", gap: 4 }}>
                      <strong style={{ ...pageStyles.detailCardValue, color: "#f8fafc" }}>{chosenVehicle ? chosenVehicle.makeModel : "No vehicle selected"}</strong>
                      <p style={{ ...pageStyles.detailCardMeta, color: "#d1d5db" }}>{chosenVehicle ? `PHP ${chosenVehicle.pricePerDay || 0}/day` : "Choose a vehicle from the left panel to begin."}</p>
                    </div>
                    <div style={pageStyles.heroPills}>
                      <span style={pageStyles.heroPill}>Signed in as {userEmail || "Guest user"}</span>
                      <span style={pageStyles.heroPill}>{bookingMode === "BOOK_NOW" ? "Full payment booking" : "Reservation mode"}</span>
                    </div>
                    {bookingNote ? <p style={{ ...pageStyles.ownerHeroCopy, margin: 0 }}>{bookingNote}</p> : null}
                  </div>

                  <div style={pageStyles.detailGrid}>
                    <div style={pageStyles.detailCard}>
                      <p style={pageStyles.detailCardLabel}>Confirmation queue</p>
                      <strong style={pageStyles.detailCardValue}>{queue.length} pending booking{queue.length === 1 ? "" : "s"}</strong>
                      <p style={pageStyles.detailCardMeta}>Approve or reject customer bookings here. Approved bookings will appear in the calendar page only for Car Owner and Administrator roles.</p>
                    </div>
                    <div style={pageStyles.detailCard}>
                      <p style={pageStyles.detailCardLabel}>Quick help</p>
                      <strong style={pageStyles.detailCardValue}>Tap a booking to inspect details</strong>
                      <p style={pageStyles.detailCardMeta}>Each card is sized for quick scanning, so you can move through requests without losing context.</p>
                    </div>
                  </div>

                  {queueFeedback ? <p style={pageStyles.meta}>{queueFeedback}</p> : null}
                  <div style={pageStyles.ownerHero}>
                    <div style={pageStyles.queueTopRow}>
                      <div>
                        <p style={{ ...pageStyles.detailCardLabel, color: "#fde68a" }}>Pending approvals</p>
                        <strong style={{ ...pageStyles.detailCardValue, color: "#f8fafc" }}>Approve or decline requests</strong>
                      </div>
                      <span style={pageStyles.queueStatus}>{queue.length} waiting</span>
                    </div>
                    <p style={pageStyles.ownerHeroCopy}>Tap a booking to inspect details, then approve or decline it using the buttons below each request.</p>
                  </div>
                  {queue.length === 0 ? (
                    <div style={{ ...pageStyles.detailCard, background: "rgba(255,255,255,0.04)" }}>
                      <strong style={pageStyles.detailCardValue}>No pending bookings</strong>
                      <p style={pageStyles.detailCardMeta}>There are no booking requests at the moment.</p>
                    </div>
                  ) : (
                    queue.map((item) => (
                      <div
                        key={item.bookingId}
                        onClick={() => setSelectedQueueItem(item)}
                        style={{ ...pageStyles.queueButton, ...(selectedQueueItem?.bookingId === item.bookingId ? pageStyles.queueButtonActive : null) }}
                      >
                        <div style={pageStyles.queueTopRow}>
                          <strong>Booking #{item.bookingId}</strong>
                          <span style={pageStyles.queueStatus}>{item.status || "PENDING"}</span>
                        </div>
                        <p style={pageStyles.queueMeta}>Car #{item.carId} | {item.renterEmail}</p>
                        <p style={pageStyles.queueMeta}>{item.startDate} {item.startTime || "09:00"} - {item.endDate} {item.endTime || "17:00"}</p>
                        <p style={pageStyles.queueMeta}>Payment: {item.paymentMethod || "N/A"}</p>
                        <div style={pageStyles.queueTopRow}>
                          <button type="button" style={pageStyles.button} onClick={async (event) => { event.stopPropagation(); setSelectedQueueItem(item); await updateQueueBooking(item.bookingId, "approve"); }}>
                            Approve
                          </button>
                          <button type="button" style={{ ...pageStyles.button, background: "#e5e7eb", color: "#111827" }} onClick={async (event) => { event.stopPropagation(); setSelectedQueueItem(item); await updateQueueBooking(item.bookingId, "reject"); }}>
                            Decline
                          </button>
                        </div>
                      </div>
                    ))
                  )}

                  {selectedQueueItem ? (
                    <div style={{ ...pageStyles.form, background: "linear-gradient(180deg, rgba(17,24,39,0.98), rgba(31,41,55,0.96))", color: "#f8fafc" }}>
                      <strong style={{ fontSize: 16 }}>Selected booking details</strong>
                      <div style={pageStyles.detailGrid}>
                        <div style={pageStyles.detailCard}>
                          <p style={pageStyles.detailCardLabel}>Mobile</p>
                          <p style={pageStyles.detailCardValue}>{selectedQueueItem.mobileNumber || "Not provided"}</p>
                        </div>
                        <div style={pageStyles.detailCard}>
                          <p style={pageStyles.detailCardLabel}>ID Type</p>
                          <p style={pageStyles.detailCardValue}>{selectedQueueItem.identityType || "Not provided"}</p>
                        </div>
                        <div style={pageStyles.detailCard}>
                          <p style={pageStyles.detailCardLabel}>Mode</p>
                          <p style={pageStyles.detailCardValue}>{selectedQueueItem.bookingMode || "RESERVATION"}</p>
                        </div>
                        <div style={pageStyles.detailCard}>
                          <p style={pageStyles.detailCardLabel}>Amount due</p>
                          <p style={pageStyles.detailCardValue}>PHP {selectedQueueItem.totalPrice || 0}</p>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
                        {selectedQueueItem.status === "PENDING" ? (
                          <>
                            <button type="button" style={pageStyles.button} onClick={async () => updateQueueBooking(selectedQueueItem.bookingId, "approve") }>
                              Approve
                            </button>
                            <button type="button" style={{ ...pageStyles.button, background: "#e5e7eb", color: "#111827" }} onClick={async () => updateQueueBooking(selectedQueueItem.bookingId, "reject") }>
                              Decline
                            </button>
                          </>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          ) : canBookAsCustomer && chosenVehicle ? (
            <div style={pageStyles.detailShell}>
              <div style={pageStyles.ownerHero}>
                <p style={pageStyles.detailCardLabel}>Selected vehicle</p>
                <strong style={{ ...pageStyles.detailCardValue, color: "#f8fafc" }}>{chosenVehicle.makeModel}</strong>
                <div style={pageStyles.heroPills}>
                  <span style={pageStyles.heroPill}>PHP {chosenVehicle.pricePerDay || 0}/day</span>
                  <span style={pageStyles.heroPill}>{bookingMode === "BOOK_NOW" ? "Book now" : "Reserve"}</span>
                  <span style={pageStyles.heroPill}>{chosenVehicle.vehicleType || "Vehicle"}</span>
                </div>
                <p style={{ ...pageStyles.ownerHeroCopy, margin: 0 }}>{chosenVehicle.description || "Review the booking details below and submit when ready."}</p>
              </div>
              <BookingForm car={chosenVehicle} renterEmail={userEmail} onBooked={onBooked} bookingMode={bookingMode} />
            </div>
          ) : normalizedRole !== "CUSTOMER" ? (
            <div style={{ padding: 14, borderRadius: 14, background: "linear-gradient(180deg, rgba(17,24,39,0.96), rgba(31,41,55,0.94))", border: "1px solid rgba(212,175,55,0.2)", color: "#f8fafc" }}>
              <strong style={{ display: "block", marginBottom: 6 }}>Customer booking only</strong>
              <p style={pageStyles.meta}>Bookings must be created from a signed-in customer account. Car Owner and Administrator roles can manage listings and approvals, but cannot submit customer bookings.</p>
            </div>
          ) : (
            <div style={{ padding: 14, borderRadius: 14, background: "linear-gradient(180deg, rgba(17,24,39,0.96), rgba(31,41,55,0.94))", border: "1px solid rgba(212,175,55,0.2)", color: "#f8fafc" }}>
              <strong style={{ display: "block", marginBottom: 6 }}>Sign in required</strong>
              <p style={pageStyles.meta}>Use a customer account to create a booking request so the reservation is tied to a real renter profile.</p>
            </div>
          )}

          {canRequestAmendment && !canManageBookings ? (
            <form onSubmit={submitAmendment} style={{ ...pageStyles.form, padding: 16, background: "linear-gradient(180deg, rgba(17,24,39,0.98), rgba(31,41,55,0.96))", color: "#f8fafc" }}>
              <div style={pageStyles.detailBanner}>
                <p style={pageStyles.detailCardLabel}>Amendment request</p>
                <strong style={pageStyles.detailCardValue}>Request a booking date change</strong>
                <p style={{ ...pageStyles.detailCardMeta, margin: 0 }}>Keep the form consistent with the rest of the booking center while remaining easy to scan.</p>
              </div>
              <label style={{ display: "grid", gap: "8px", padding: 14, borderRadius: 16, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(212,175,55,0.14)", boxShadow: "0 8px 22px rgba(15, 23, 42, 0.12)" }}>
                <span style={{ color: "#e5e7eb", fontWeight: 700 }}>New Start Date</span>
                <input type="date" value={newStartDate} onChange={(event) => setNewStartDate(event.target.value)} style={{ ...pageStyles.input, background: "rgba(255,255,255,0.05)", color: "#f8fafc" }} required />
              </label>
              <label style={{ display: "grid", gap: "8px", padding: 14, borderRadius: 16, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(212,175,55,0.14)", boxShadow: "0 8px 22px rgba(15, 23, 42, 0.12)" }}>
                <span style={{ color: "#e5e7eb", fontWeight: 700 }}>New End Date</span>
                <input type="date" value={newEndDate} onChange={(event) => setNewEndDate(event.target.value)} style={{ ...pageStyles.input, background: "rgba(255,255,255,0.05)", color: "#f8fafc" }} required />
              </label>
              <label style={{ display: "grid", gap: "8px", padding: 14, borderRadius: 16, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(212,175,55,0.14)", boxShadow: "0 8px 22px rgba(15, 23, 42, 0.12)" }}>
                <span style={{ color: "#e5e7eb", fontWeight: 700 }}>Reason (optional)</span>
                <input value={amendmentReason} onChange={(event) => setAmendmentReason(event.target.value)} placeholder="Reason for date change" style={{ ...pageStyles.input, background: "rgba(255,255,255,0.05)", color: "#f8fafc" }} />
              </label>
              <button type="submit" style={pageStyles.button}>Submit Amendment Request</button>
              {amendmentFeedback ? <p style={pageStyles.meta}>{amendmentFeedback}</p> : null}
            </form>
          ) : null}
        </aside>
      </div>

      <p style={pageStyles.meta}>
        Use the vehicle list on the left to change the active reservation target.
      </p>
    </section>
  );
}

export default BookingPage;
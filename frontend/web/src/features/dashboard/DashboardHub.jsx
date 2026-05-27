import React, { useEffect, useState } from "react";
import "./DashboardHub.css";

function formatPrice(value) {
  return `PHP ${Number(value || 0).toLocaleString()}`;
}

function formatSummaryDate(dateString) {
  if (!dateString) return "";
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return String(dateString);
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

function formatSummaryTime(timeString) {
  if (!timeString) return "";
  const [hourText, minuteText = "00"] = String(timeString).split(":");
  const hour = Number(hourText);
  if (!Number.isFinite(hour)) return String(timeString);
  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${displayHour}:${minuteText.padStart(2, "0")} ${suffix}`;
}

export default function DashboardHub({
  userEmail,
  userRole,
  query,
  setQuery,
  selectedLocation,
  setSelectedLocation,
  locationOptions,
  visibleVehicles,
  selectedVehicle,
  onSelectVehicle,
  onOpenBooking,
  onOpenProfile,
  onOpenRoutes,
  onSignOut,
  onOpenSupport,
  onOpenDestinations,
  onOpenFleet,
  canManageFleet,
  activeBooking
}) {
  const [bookingActionState, setBookingActionState] = useState({ type: "", message: "", status: "" });
  const [bookingActionBusy, setBookingActionBusy] = useState("");
  const [pendingBookings, setPendingBookings] = useState([]);
  const [selectedPendingBookingId, setSelectedPendingBookingId] = useState(null);
  const bookingTarget = selectedVehicle || visibleVehicles[0] || null;
  const vehiclesSectionTitle = canManageFleet ? "My Vehicles" : "Vehicles near you";
  const normalizedUserRole = String(userRole || "").toUpperCase();
  const heroEyebrow = canManageFleet ? "Owner Control Center" : "Customer Explorer";
  const heroTitle = canManageFleet ? "Manage your fleet without losing the booking flow." : "Drive something worth remembering.";
  const heroCopy = canManageFleet
    ? "Keep your vehicles, booking queue, and live pickup visibility in one place."
    : "Compare verified vehicles, keep the pickup plan visible, and move from browse to booking with a clean rental flow.";
  const bookingName = bookingTarget?.makeModel || `Car #${activeBooking?.carId || ""}`;
  const bookingDate = formatSummaryDate(activeBooking?.startDate);
  const bookingTime = formatSummaryTime(activeBooking?.startTime);
  const hasRealBooking = Boolean(activeBooking?.bookingId);
  const displayedBookingStatus = bookingActionState.status || activeBooking?.status || "PENDING";
  const locationLabel = selectedLocation && selectedLocation !== "All Locations"
    ? selectedLocation
    : bookingTarget?.location || "Pickup / drop-off not set yet";

  useEffect(() => {
    setBookingActionState({ type: "", message: "", status: "" });
    setBookingActionBusy("");
  }, [activeBooking?.bookingId]);

  useEffect(() => {
    let mounted = true;

    async function fetchPendingBookings() {
      try {
        const query = new URLSearchParams();
        query.set("pendingOnly", "true");
        if (canManageFleet && userEmail) {
          query.set("ownerEmail", userEmail);
        }

        const response = await fetch(`/api/rental/bookings?${query.toString()}`);
        const data = await response.json().catch(() => ([]));

        if (!mounted) {
          return;
        }

        const bookings = Array.isArray(data) ? data : [];
        setPendingBookings(bookings);
        setSelectedPendingBookingId((current) => {
          if (current && bookings.some((booking) => booking.bookingId === current)) {
            return current;
          }
          return bookings[0]?.bookingId || null;
        });
      } catch {
        if (mounted) {
          setPendingBookings([]);
          setSelectedPendingBookingId(null);
        }
      }
    }

    if (canManageFleet) {
      fetchPendingBookings();
    } else {
      setPendingBookings([]);
      setSelectedPendingBookingId(null);
    }

    return () => {
      mounted = false;
    };
  }, [canManageFleet, userEmail]);

  const refreshPendingBookings = async () => {
    try {
      const query = new URLSearchParams();
      query.set("pendingOnly", "true");
      if (canManageFleet && userEmail) {
        query.set("ownerEmail", userEmail);
      }

      const response = await fetch(`/api/rental/bookings?${query.toString()}`);
      const data = await response.json().catch(() => ([]));
      const bookings = Array.isArray(data) ? data : [];
      setPendingBookings(bookings);
      setSelectedPendingBookingId((current) => {
        if (current && bookings.some((booking) => booking.bookingId === current)) {
          return current;
        }
        return bookings[0]?.bookingId || null;
      });
    } catch {
      setPendingBookings([]);
      setSelectedPendingBookingId(null);
    }
  };

  const handleBookingAction = async (bookingId, action) => {
    if (!bookingId || bookingActionBusy) return;

    setBookingActionBusy(action);
    setBookingActionState({ type: "", message: "", status: "" });

    try {
      const response = await fetch(`/api/rental/bookings/${bookingId}/${action}`, { method: "POST" });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || `Unable to ${action} booking.`);
      }

      setBookingActionState({
        type: "success",
        message: action === "approve" ? "Booking approved. The customer will receive an email confirmation." : "Booking declined. The customer will receive an email update.",
        status: data.status || (action === "approve" ? "APPROVED" : "REJECTED")
      });
      await refreshPendingBookings();
    } catch (error) {
      setBookingActionState({ type: "error", message: error.message || `Unable to ${action} booking.`, status: displayedBookingStatus });
    } finally {
      setBookingActionBusy("");
    }
  };

  return (
    <div className="dashboard-shell">
      <section className="dashboard-topbar">
        <div className="dashboard-searchbar">
          <span className="dashboard-search-icon" aria-hidden="true">⌕</span>
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pickup location or vehicle..."
            aria-label="Search pickup location or vehicle"
          />
          <button type="button" className="dashboard-search-button" onClick={() => onOpenDestinations?.()}>
            Search
          </button>
        </div>

        <div className="dashboard-online-pill">
          <strong>Featured right now</strong>
          <small>{visibleVehicles.length} verified vehicles ready to browse with live pickup visibility.</small>
        </div>
      </section>

      <section className="dashboard-grid">
        <main className="dashboard-center">
          <header className="dashboard-hero">
            <div>
              <p className="dashboard-eyebrow">{heroEyebrow}</p>
              <h1>{heroTitle}</h1>
              <p>{heroCopy}</p>
            </div>

            <button type="button" className="dashboard-filter-icon" aria-label="Filter vehicles">
              ⌵
            </button>
          </header>

          <section className="dashboard-vehicle-list">
            <div className="dashboard-list-header">
              <span>{vehiclesSectionTitle}</span>
              <button type="button" onClick={() => onOpenDestinations?.()}>
                View all &rsaquo;
              </button>
            </div>

            <div className="dashboard-cards-grid">
              {visibleVehicles.map((vehicle) => (
                <button
                  key={vehicle.id}
                  type="button"
                  className={`dashboard-car-card ${selectedVehicle?.id === vehicle.id ? "dashboard-car-card-active" : ""}`}
                  onClick={() => onSelectVehicle?.(vehicle)}
                >
                  <div className="dashboard-car-photo" style={{ background: vehicle.tone }}>
                    {vehicle.imageDataUrl ? (
                      <img
                        src={vehicle.imageDataUrl}
                        alt={vehicle.makeModel}
                        className="dashboard-car-photo-image"
                      />
                    ) : null}
                    <div className="dashboard-car-photo-glow" />
                    <div className="dashboard-car-photo-text">
                      {vehicle.makeModel}
                    </div>
                  </div>

                  <div className="dashboard-car-copy">
                    <div className="dashboard-car-copy-top">
                      <strong>{vehicle.makeModel}</strong>
                      <span>{formatPrice(vehicle.pricePerDay)}/day</span>
                    </div>
                    <p>{vehicle.category || vehicle.status || "Premium"}</p>
                    <div className="dashboard-car-meta">
                      <span>{vehicle.fuelType || "Electric"}</span>
                      <span>{vehicle.passengers || 4} Seats</span>
                      <span>{vehicle.transmission || "Auto"}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

        </main>

        <aside className="dashboard-booking-hub">
          <div className="dashboard-booking-card">
            <h2>Booking Hub</h2>
            <p className="dashboard-booking-meta">Confirmation Summary</p>

            {hasRealBooking ? (
              <>
                <div className="dashboard-summary-banner">
                  <strong>{bookingName} at {bookingTime || "—"} on {bookingDate || "—"}</strong>
                  <span>Pickup or drop-off details appear below.</span>
                </div>

                <div className="dashboard-summary-row">
                  <span>Pickup / drop-off</span>
                  <strong>{locationLabel}</strong>
                  <small>{activeBooking?.bookingMode || "Customer booking"}</small>
                </div>

                <div className="dashboard-summary-row">
                  <span>Booked by</span>
                  <strong>{activeBooking?.renterEmail || "Customer account"}</strong>
                  <small>{displayedBookingStatus}</small>
                </div>

                <div className="dashboard-selected-vehicle">
                  <div className="dashboard-selected-photo" style={{ background: bookingTarget?.tone || "linear-gradient(135deg, #2f3a4f, #8ca2c7)" }}>
                    {bookingTarget?.imageDataUrl ? (
                      <img
                        src={bookingTarget.imageDataUrl}
                        alt={bookingTarget.makeModel || "Selected vehicle"}
                        className="dashboard-selected-photo-image"
                      />
                    ) : null}
                  </div>
                  <div>
                    <strong>{bookingTarget?.makeModel || "Selected vehicle"}</strong>
                    <span>{bookingTarget?.category === "SUV" ? "Premium SUV" : "Premium Electric"}</span>
                  </div>
                </div>

                <div className="dashboard-helpers">
                  <div>Pickup confirmed</div>
                  <div>{activeBooking?.status || "PENDING"}</div>
                </div>

                <div className="dashboard-total-row">
                  <span>Total</span>
                  <strong>{formatPrice(activeBooking?.totalPrice || (bookingTarget?.pricePerDay || 8000) * 3.1)}</strong>
                </div>

                {canManageFleet && displayedBookingStatus === "PENDING" ? (
                  <div className="dashboard-booking-actions">
                    <button
                      type="button"
                      className="dashboard-booking-action"
                      onClick={() => handleBookingAction("approve")}
                      disabled={bookingActionBusy === "approve"}
                    >
                      {bookingActionBusy === "approve" ? "Approving..." : "Approve"}
                    </button>
                    <button
                      type="button"
                      className="dashboard-booking-action dashboard-booking-action-secondary"
                      onClick={() => handleBookingAction("reject")}
                      disabled={bookingActionBusy === "reject"}
                    >
                      {bookingActionBusy === "reject" ? "Declining..." : "Decline"}
                    </button>
                  </div>
                ) : null}

                {bookingActionState.message ? (
                  <div className={`dashboard-booking-action-note dashboard-booking-action-note-${bookingActionState.type || "info"}`} role="status">
                    {bookingActionState.message}
                  </div>
                ) : null}
              </>
            ) : (
              <div className="dashboard-summary-empty">
                <strong>No customer booking selected yet.</strong>
                <span>When a real booking is submitted, the confirmation summary will show the vehicle, time, and pickup/drop-off details here.</span>
              </div>
            )}

            {canManageFleet ? (
              <div className="dashboard-pending-panel">
                <div className="dashboard-pending-header">
                  <div>
                    <p className="dashboard-pending-eyebrow">Pending booking queue</p>
                    <h3>Approve or decline requests here</h3>
                  </div>
                  <span className="dashboard-pending-count">{pendingBookings.length} waiting</span>
                </div>

                {pendingBookings.length === 0 ? (
                  <div className="dashboard-pending-empty">
                    <strong>No pending bookings</strong>
                    <span>New customer bookings will appear here with clear approve and decline controls.</span>
                  </div>
                ) : (
                  <div className="dashboard-pending-list">
                    {pendingBookings.map((booking) => (
                      <div
                        key={booking.bookingId}
                        className={`dashboard-pending-card ${selectedPendingBookingId === booking.bookingId ? "dashboard-pending-card-active" : ""}`}
                        onClick={() => setSelectedPendingBookingId(booking.bookingId)}
                      >
                        <div className="dashboard-pending-card-top">
                          <strong>Booking #{booking.bookingId}</strong>
                          <span>{booking.status || "PENDING"}</span>
                        </div>
                        <p>{booking.renterEmail}</p>
                        <small>
                          {formatSummaryDate(booking.startDate)} {formatSummaryTime(booking.startTime)} - {formatSummaryDate(booking.endDate)} {formatSummaryTime(booking.endTime)}
                        </small>
                        <div className="dashboard-pending-card-actions">
                          <button type="button" className="dashboard-booking-action" onClick={(event) => { event.stopPropagation(); handleBookingAction(booking.bookingId, "approve"); }} disabled={bookingActionBusy === "approve"}>
                            Approve
                          </button>
                          <button type="button" className="dashboard-booking-action dashboard-booking-action-secondary" onClick={(event) => { event.stopPropagation(); handleBookingAction(booking.bookingId, "reject"); }} disabled={bookingActionBusy === "reject"}>
                            Decline
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : null}

            {normalizedUserRole !== "CAR_OWNER" ? (
              <button type="button" className="dashboard-booking-button" onClick={onOpenBooking}>
                Start Booking
              </button>
            ) : null}
          </div>
        </aside>
      </section>
    </div>
  );
}

import React, { useState } from "react";

export default function BookingForm({ car, onBooked }) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [renterEmail, setRenterEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const submit = async (e) => {
    e.preventDefault();

    if (endDate < startDate) {
      setFeedback({ type: "error", message: "End date must be the same as or later than your start date." });
      return;
    }

    setIsSubmitting(true);
    setFeedback({ type: "", message: "" });

    const body = {
      carId: car.id,
      renterEmail: renterEmail.trim().toLowerCase(),
      startDate,
      endDate
    };

    try {
      const res = await fetch("/api/rental/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        setFeedback({ type: "success", message: "Booking confirmed. A confirmation record was created successfully." });
        onBooked(data);
        setStartDate("");
        setEndDate("");
      } else {
        const txt = await res.text();
        setFeedback({ type: "error", message: `Booking failed: ${txt || "Please try again."}` });
      }
    } catch (error) {
      setFeedback({ type: "error", message: error.message || "Booking request failed. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      style={{
        marginTop: 12,
        padding: 16,
        borderRadius: 16,
        background: "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(245,245,245,0.96))",
        border: "1px solid rgba(212,175,55,0.22)",
        color: "#111111"
      }}
    >
      <h4 style={{ marginTop: 0, marginBottom: 12 }}>Reserve {car.makeModel}</h4>
      <p style={{ marginTop: 0, marginBottom: 12, color: "#4b5563" }}>Complete the details below to finalize your reservation.</p>
      <div style={{ display: "grid", gap: 12 }}>
        <label style={{ display: "grid", gap: 6 }}>
          <span>Renter Email</span>
          <input
            value={renterEmail}
            onChange={(e) => setRenterEmail(e.target.value)}
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            required
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #b6b6b6",
              background: "#ffffff",
              color: "#111111"
            }}
          />
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          <span>Start Date</span>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            required
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #b6b6b6",
              background: "#ffffff",
              color: "#111111"
            }}
          />
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          <span>End Date</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            min={startDate || new Date().toISOString().split("T")[0]}
            required
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #b6b6b6",
              background: "#ffffff",
              color: "#111111"
            }}
          />
        </label>
      </div>
      {feedback.message ? (
        <p
          role="status"
          style={{
            marginTop: 12,
            marginBottom: 0,
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid rgba(212, 175, 55, 0.28)",
            color: feedback.type === "success" ? "#111111" : "#7f1d1d",
            background: feedback.type === "success" ? "#f8fafc" : "#f3f4f6"
          }}
        >
          {feedback.message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={isSubmitting}
        style={{
          marginTop: 12,
          padding: "10px 14px",
          border: "none",
          borderRadius: 10,
          background: "linear-gradient(135deg, #d4af37, #b58c1d)",
          color: "#111111",
          fontWeight: 700,
          cursor: "pointer"
        }}
      >
        {isSubmitting ? "Confirming Reservation..." : "Confirm Reservation"}
      </button>
    </form>
  );
}

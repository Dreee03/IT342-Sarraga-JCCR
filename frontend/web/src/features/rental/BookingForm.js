import React, { useEffect, useMemo, useState } from "react";
import api from "../../lib/api";

const bookingModes = {
  RESERVATION: {
    label: "Reservation",
    paymentMethods: ["ONLINE_BANK", "QR_CODE"],
    description: "Reservation fee acts as the security deposit and is refundable if the car is returned with no damage and enough fuel."
  },
  BOOK_NOW: {
    label: "Book Now",
    paymentMethods: ["ONLINE_BANK", "CASH", "QR_CODE"],
    description: "Book now charges the rental total plus the refundable security deposit."
  }
};

export default function BookingForm({ car, renterEmail: defaultRenterEmail = "", onBooked, bookingMode = "RESERVATION" }) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");
  const [renterEmail, setRenterEmail] = useState(defaultRenterEmail);
  const [mobileNumber, setMobileNumber] = useState("");
  const [identityType, setIdentityType] = useState("Drivers License");
  const [identityFile, setIdentityFile] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("ONLINE_BANK");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  useEffect(() => {
    if (!renterEmail.trim() && defaultRenterEmail) {
      setRenterEmail(defaultRenterEmail);
    }
  }, [defaultRenterEmail, renterEmail]);

  const selectedMode = bookingModes[bookingMode] || bookingModes.RESERVATION;

  const validateBooking = () => {
    if (!startDate || !endDate) {
      return "Please choose both your start and end dates.";
    }

    if (endDate < startDate) {
      return "End date must be the same as or later than your start date.";
    }

    const startMoment = new Date(`${startDate}T${startTime || "09:00"}:00`);
    const endMoment = new Date(`${endDate}T${endTime || "17:00"}:00`);
    if (endMoment < startMoment) {
      return "End date and time must be after your start date and time.";
    }

    if (!renterEmail.trim()) {
      return "Sign in so we can attach this reservation to your account.";
    }

    if (!mobileNumber.trim()) {
      return "Please provide a mobile number so the team can reach you.";
    }

    if (!identityFile) {
      return "Please upload a Driver's License or valid ID before continuing.";
    }

    if (!paymentMethod) {
      return "Please choose a payment method to continue.";
    }

    return "";
  };

  const bill = useMemo(() => {
    const pricePerDay = Number(car?.pricePerDay || 0);
    const start = startDate ? new Date(`${startDate}T${startTime || "09:00"}:00`) : null;
    const end = endDate ? new Date(`${endDate}T${endTime || "17:00"}:00`) : null;
    const days = start && end ? Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1) : 1;
    const rentalTotal = pricePerDay * days;
    const securityDeposit = Math.max(1000, Math.round(pricePerDay * 0.2));
    const totalDue = bookingMode === "BOOK_NOW" ? rentalTotal + securityDeposit : securityDeposit;
    return { days, pricePerDay, rentalTotal, securityDeposit, totalDue };
  }, [bookingMode, car, endDate, endTime, startDate, startTime]);

  const allowedPaymentMethods = selectedMode.paymentMethods;
  const formTheme = {
    shell: {
      marginTop: 12,
      padding: 18,
      borderRadius: 24,
      background:
        "linear-gradient(180deg, rgba(10,10,10,0.98), rgba(24,24,24,0.95))",
      border: "1px solid rgba(212,175,55,0.22)",
      color: "#f8fafc",
      boxShadow: "0 24px 60px rgba(15, 23, 42, 0.28)",
      position: "relative",
      overflow: "hidden"
    },
    shellGlow: {
      content: '""',
      position: "absolute",
      inset: "auto -12% -18% auto",
      width: 220,
      height: 220,
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(212,175,55,0.18) 0%, rgba(212,175,55,0.04) 55%, transparent 72%)",
      pointerEvents: "none"
    },
    hero: {
      display: "grid",
      gap: 10,
      marginBottom: 14,
      padding: 18,
      borderRadius: 18,
      background: "linear-gradient(135deg, rgba(17,24,39,0.97), rgba(45,45,45,0.95))",
      color: "#f8fafc"
    },
    eyebrowRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      flexWrap: "wrap"
    },
    eyebrow: {
      margin: 0,
      textTransform: "uppercase",
      letterSpacing: "0.12em",
      color: "#d4af37",
      fontSize: 11,
      fontWeight: 800
    },
    title: {
      margin: 0,
      fontSize: 21,
      lineHeight: 1.1
    },
    modePill: {
      padding: "7px 12px",
      borderRadius: 999,
      background: bookingMode === "BOOK_NOW" ? "rgba(212,175,55,0.18)" : "rgba(15,118,110,0.18)",
      color: "#f8fafc",
      fontWeight: 800,
      fontSize: 12
    },
    heroCopy: {
      margin: 0,
      color: "#d1d5db",
      lineHeight: 1.6
    },
    sections: {
      display: "grid",
      gap: 12
    },
    sectionCard: {
      display: "grid",
      gap: 14,
      padding: 16,
      borderRadius: 18,
      background: "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.03))",
      border: "1px solid rgba(212,175,55,0.16)",
      boxShadow: "0 12px 30px rgba(15, 23, 42, 0.14)"
    },
    sectionTitle: {
      margin: 0,
      color: "#d4af37",
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      fontSize: 11,
      fontWeight: 800
    },
    sectionCopy: {
      margin: 0,
      color: "#cbd5e1",
      fontSize: 13,
      lineHeight: 1.55
    },
    grid: {
      display: "grid",
      gap: 12
    },
    twoCol: {
      display: "grid",
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
      gap: 12
    },
    field: {
      display: "grid",
      gap: 8,
      padding: 14,
      borderRadius: 16,
      background: "linear-gradient(180deg, rgba(17,24,39,0.98), rgba(31,41,55,0.96))",
      border: "1px solid rgba(212,175,55,0.14)",
      boxShadow: "0 8px 22px rgba(15, 23, 42, 0.12)"
    },
    label: {
      fontSize: 13,
      fontWeight: 700,
      color: "#f8fafc"
    },
    input: {
      padding: "12px 14px",
      borderRadius: 14,
      border: "1px solid rgba(212,175,55,0.18)",
      background: "linear-gradient(180deg, rgba(17,24,39,0.98), rgba(31,41,55,0.96))",
      color: "#f8fafc",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
      outline: "none"
    },
    select: {
      padding: "12px 14px",
      borderRadius: 14,
      border: "1px solid rgba(212,175,55,0.18)",
      background: "linear-gradient(180deg, rgba(17,24,39,0.98), rgba(31,41,55,0.96))",
      color: "#f8fafc",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
      outline: "none"
    },
    helper: {
      fontSize: 12,
      color: "#cbd5e1",
      fontWeight: 600,
      lineHeight: 1.5
    },
    preview: {
      width: "100%",
      maxHeight: 180,
      objectFit: "cover",
      borderRadius: 16,
      border: "1px solid rgba(212,175,55,0.2)",
      boxShadow: "0 10px 24px rgba(15, 23, 42, 0.08)"
    },
    summaryCard: {
      display: "grid",
      gap: 8,
      padding: 16,
      borderRadius: 18,
      background: "linear-gradient(135deg, rgba(17,24,39,0.98), rgba(31,41,55,0.96))",
      border: "1px solid rgba(212,175,55,0.18)",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)"
    },
    summaryLine: {
      display: "flex",
      justifyContent: "space-between",
      gap: 12,
      fontSize: 13,
      color: "#e5e7eb"
    },
    summaryTotal: {
      display: "flex",
      justifyContent: "space-between",
      gap: 12,
      paddingTop: 8,
      borderTop: "1px solid rgba(212,175,55,0.16)",
      fontSize: 14,
      fontWeight: 800,
      color: "#f8fafc"
    },
    note: {
      marginTop: 12,
      padding: 12,
      borderRadius: 16,
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(212,175,55,0.14)",
      color: "#cbd5e1",
      fontSize: 13,
      lineHeight: 1.55
    },
    message: {
      marginTop: 12,
      marginBottom: 0,
      padding: "10px 12px",
      borderRadius: 12,
      border: "1px solid rgba(212,175,55,0.28)",
      fontSize: 13,
      lineHeight: 1.5
    },
    button: {
      marginTop: 12,
      padding: "12px 14px",
      border: "none",
      borderRadius: 12,
      background: "linear-gradient(135deg, #d4af37, #b58c1d)",
      color: "#111111",
      fontWeight: 800,
      cursor: "pointer",
      boxShadow: "0 12px 24px rgba(181, 140, 29, 0.24)"
    }
  };

  const submit = async (e) => {
    e.preventDefault();

    const validationError = validateBooking();
    if (validationError) {
      setFeedback({ type: "error", message: validationError });
      return;
    }

    setIsSubmitting(true);
    setFeedback({ type: "", message: "" });

    const normalizedRenterEmail = renterEmail.trim().toLowerCase();

    const body = {
      carId: car.carId || car.id,
      renterEmail: normalizedRenterEmail,
      startDate,
      endDate,
      startTime,
      endTime,
      bookingMode,
      mobileNumber: mobileNumber.trim(),
      identityType,
      identityFileName: identityFile?.name || "",
      paymentMethod,
      paymentPlan: bookingMode === "BOOK_NOW" ? "FULL_PAYMENT" : "RESERVATION_DEPOSIT",
      totalDue: bill.totalDue,
      securityDeposit: bill.securityDeposit,
      rentalTotal: bill.rentalTotal
    };

    try {
      const res = await api.post("/api/rental/bookings", body);
      const data = res.data || {};
      setFeedback({ type: "success", message: data.status === "PENDING" ? "Booking request submitted and is waiting for approval." : "Booking confirmed. A confirmation record was created successfully." });
      onBooked && onBooked(data);
      setStartDate("");
      setEndDate("");
      setStartTime("09:00");
      setEndTime("17:00");
      setMobileNumber("");
      setIdentityType("Drivers License");
      setIdentityFile(null);
    } catch (error) {
      const msg = error?.response?.data || error.message || "Booking request failed. Please try again.";
      setFeedback({ type: "error", message: String(msg) });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      noValidate
      onSubmit={submit}
      style={formTheme.shell}
    >
      <div style={formTheme.shellGlow} />
      <div style={formTheme.hero}>
        <div style={formTheme.eyebrowRow}>
          <div>
            <p style={formTheme.eyebrow}>Booking details</p>
            <h4 style={formTheme.title}>Reserve {car.makeModel}</h4>
          </div>
          <span style={formTheme.modePill}>{selectedMode.label}</span>
        </div>
        <p style={formTheme.heroCopy}>{selectedMode.description}</p>
        <div style={{ padding: 12, borderRadius: 14, border: "1px solid rgba(212, 175, 55, 0.18)", background: "rgba(255,247,237,0.96)", color: "#7c2d12", fontSize: 13, lineHeight: 1.55 }}>
          Fill in the date range, contact number, and ID upload to continue. A confirmation message appears after the booking is recorded.
        </div>
      </div>
      <div style={formTheme.sections}>
        <div style={formTheme.sectionCard}>
          <div>
            <p style={formTheme.sectionTitle}>Trip information</p>
            <p style={formTheme.sectionCopy}>Use the same trip dates and contact details when you come back to amend a booking.</p>
          </div>
          <div style={formTheme.grid}>
            <label style={formTheme.field}>
              <span style={formTheme.label}>Renter Email</span>
              <input value={renterEmail} onChange={(e) => setRenterEmail(e.target.value)} type="email" placeholder="name@example.com" autoComplete="email" readOnly={Boolean(defaultRenterEmail)} style={formTheme.input} />
            </label>
            <div style={formTheme.twoCol}>
              <label style={formTheme.field}>
                <span style={formTheme.label}>Start Date</span>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} min={new Date().toISOString().split("T")[0]} style={formTheme.input} />
              </label>
              <label style={formTheme.field}>
                <span style={formTheme.label}>End Date</span>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} min={startDate || new Date().toISOString().split("T")[0]} style={formTheme.input} />
              </label>
            </div>
            <div style={formTheme.twoCol}>
              <label style={formTheme.field}>
                <span style={formTheme.label}>Start Time</span>
                <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} style={formTheme.input} />
              </label>
              <label style={formTheme.field}>
                <span style={formTheme.label}>End Time</span>
                <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} style={formTheme.input} />
              </label>
            </div>
            <label style={formTheme.field}>
              <span style={formTheme.label}>Mobile Number</span>
              <input value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} placeholder="09xx xxx xxxx" style={formTheme.input} />
            </label>
          </div>
        </div>

        <div style={formTheme.sectionCard}>
          <div>
            <p style={formTheme.sectionTitle}>Identity and payment</p>
            <p style={formTheme.sectionCopy}>The payment controls stay visible beside the price summary so the next action is obvious.</p>
          </div>
          <div style={formTheme.grid}>
            <label style={formTheme.field}>
              <span style={formTheme.label}>Upload Driver's License / Valid ID</span>
              <input type="file" accept="image/*,.pdf" onChange={(e) => setIdentityFile(e.target.files?.[0] || null)} style={{ padding: "10px 0", color: "#111827" }} />
              {identityFile ? <span style={formTheme.helper}>Image selected and ready to save.</span> : <span style={formTheme.helper}>Upload a photo or PDF so the owner can verify your booking.</span>}
            </label>
            <label style={formTheme.field}>
              <span style={formTheme.label}>ID Type</span>
              <select value={identityType} onChange={(e) => setIdentityType(e.target.value)} style={formTheme.select}>
                <option>Drivers License</option>
                <option>Valid ID</option>
              </select>
            </label>
          </div>
          <div style={formTheme.summaryCard}>
            <strong style={{ fontSize: 14, color: "#111827" }}>Bill Breakdown</strong>
            <div style={formTheme.summaryLine}><span>Rate per day</span><span>PHP {bill.pricePerDay}</span></div>
            <div style={formTheme.summaryLine}><span>Rental days</span><span>{bill.days}</span></div>
            <div style={formTheme.summaryLine}><span>Rental total</span><span>PHP {bill.rentalTotal}</span></div>
            <div style={formTheme.summaryLine}><span>Security deposit / cash bond</span><span>PHP {bill.securityDeposit}</span></div>
            <div style={formTheme.summaryTotal}><span>Total due</span><span>PHP {bill.totalDue}</span></div>
            <p style={{ margin: 0, color: "#7c2d12", fontSize: 13, lineHeight: 1.55 }}>
              {bookingMode === "RESERVATION" ? "The reservation fee is the refundable security deposit." : "The total bill includes the refundable security deposit."}
            </p>
          </div>
          <label style={formTheme.field}>
            <span style={formTheme.label}>Payment Method</span>
            <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} style={formTheme.select}>
              {allowedPaymentMethods.includes("ONLINE_BANK") ? <option value="ONLINE_BANK">Online Bank Payment</option> : null}
              {allowedPaymentMethods.includes("CASH") ? <option value="CASH">Cash Payment</option> : null}
              {allowedPaymentMethods.includes("QR_CODE") ? <option value="QR_CODE">QR Code Payment</option> : null}
            </select>
          </label>
        </div>
      </div>

      <div style={formTheme.note}>
        {bookingMode === "RESERVATION"
          ? "Cash is disabled for reservation requests. Only online bank or QR code payments are accepted."
          : "Choose how you want to settle the full bill: online bank, cash, or QR code."}
      </div>
      {feedback.message ? (
        <p
          role="status"
          style={{
            ...formTheme.message,
            background: feedback.type === "success" ? "rgba(212,175,55,0.12)" : "rgba(127,29,29,0.24)",
            color: feedback.type === "success" ? "#f8fafc" : "#fecaca"
          }}
        >
          {feedback.message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        style={formTheme.button}
      >
        {isSubmitting ? "Submitting..." : bookingMode === "BOOK_NOW" ? "Confirm Book Now" : "Reserve Now"}
      </button>
    </form>
  );
}

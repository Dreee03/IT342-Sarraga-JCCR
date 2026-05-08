import React, { useEffect, useState } from "react";

export default function CarList({ onBook }) {
  const [cars, setCars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    setIsLoading(true);
    setError("");

    fetch("/api/rental/cars")
      .then((r) => {
        if (!r.ok) {
          throw new Error("Unable to load available vehicles at the moment.");
        }

        return r.json();
      })
      .then((data) => {
        if (isMounted) {
          setCars(Array.isArray(data) ? data : []);
        }
      })
      .catch((loadError) => {
        if (isMounted) {
          setCars([]);
          setError(loadError.message || "Unable to load vehicles right now.");
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div style={{ color: "#111111" }}>
      <h3 style={{ marginBottom: 12, color: "#111111" }}>Available Vehicles</h3>
      {isLoading && <p style={{ color: "#4b5563" }}>Loading vehicle inventory...</p>}
      {!isLoading && error && <p style={{ color: "#7f1d1d" }}>{error}</p>}
      {!isLoading && !error && cars.length === 0 && <p style={{ color: "#4b5563" }}>No vehicles are currently listed. Please check back in a few minutes.</p>}
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
        {cars.map((c) => (
          <li
            key={c.id}
            style={{
              padding: 16,
              borderRadius: 16,
              background: "linear-gradient(135deg, rgba(212,175,55,0.12), rgba(255,255,255,0.95))",
              border: "1px solid rgba(212,175,55,0.25)",
              boxShadow: "0 12px 30px rgba(0,0,0,0.08)"
            }}
          >
            <strong style={{ fontSize: 16 }}>{c.makeModel}</strong>
            <div style={{ marginTop: 4, color: "#111111", fontWeight: 700 }}>From PHP {c.pricePerDay} / day</div>
            <div style={{ marginTop: 8, color: "#4b5563" }}>{c.description}</div>
            <button
              type="button"
              onClick={() => onBook(c)}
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
              Reserve This Vehicle
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

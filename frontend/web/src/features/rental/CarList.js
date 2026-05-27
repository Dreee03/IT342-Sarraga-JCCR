import React, { useEffect, useMemo, useState } from "react";

export default function CarList({ onBook, userRole = "CUSTOMER", onEditCar, onDeleteCar }) {
  const [cars, setCars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchText, setSearchText] = useState("");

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

  const visibleCars = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase();
    if (!normalizedSearch) {
      return cars;
    }

    return cars.filter((car) => {
      return [car.makeModel, car.description, car.vehicleType, car.transmission, car.ownerEmail]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);
    });
  }, [cars, searchText]);

  return (
    <div style={{ color: "#f8fafc", display: "grid", gap: 12 }}>
      <div style={searchStyles.shell}>
        <div style={searchStyles.heroRow}>
          <div>
            <p style={searchStyles.eyebrow}>Search inventory</p>
            <h3 style={searchStyles.title}>Available Vehicles</h3>
          </div>
          <span style={searchStyles.badge}>{visibleCars.length} found</span>
        </div>
        <div style={searchStyles.bar}>
          <span style={searchStyles.icon} aria-hidden="true">⌕</span>
          <input
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search make, model, type, or owner"
            aria-label="Search vehicles"
            style={searchStyles.input}
          />
          {searchText ? (
            <button type="button" onClick={() => setSearchText("")} style={searchStyles.clearButton}>
              Clear
            </button>
          ) : null}
        </div>
      </div>
      {isLoading && <p style={{ color: "#cbd5e1" }}>Loading vehicle inventory...</p>}
      {!isLoading && error && <p style={{ color: "#fecaca" }}>{error}</p>}
      {!isLoading && !error && cars.length === 0 && <p style={{ color: "#cbd5e1" }}>No vehicles are currently listed. Please check back in a few minutes.</p>}
      {!isLoading && !error && cars.length > 0 && visibleCars.length === 0 ? <p style={{ color: "#cbd5e1" }}>No vehicles match your search.</p> : null}
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
        {visibleCars.map((c) => (
          <li
            key={c.id}
            style={{
              padding: 16,
              borderRadius: 16,
              background: "linear-gradient(180deg, rgba(17,24,39,0.98), rgba(31,41,55,0.96))",
              border: "1px solid rgba(212,175,55,0.25)",
              boxShadow: "0 12px 30px rgba(0,0,0,0.08)"
            }}
          >
            <strong style={{ fontSize: 16, color: "#f8fafc" }}>{c.makeModel}</strong>
            <div style={{ marginTop: 4, color: "#e5e7eb", fontWeight: 700 }}>From PHP {c.pricePerDay} / day</div>
            <div style={{ marginTop: 8, color: "#cbd5e1" }}>{c.description}</div>
            {String(userRole).toUpperCase() === "CAR_OWNER" || String(userRole).toUpperCase() === "ADMINISTRATOR" ? (
              <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => onEditCar?.(c)}
                  style={{
                    padding: "10px 14px",
                    border: "none",
                    borderRadius: 10,
                    background: "rgba(212,175,55,0.18)",
                    color: "#f8fafc",
                    fontWeight: 700,
                    cursor: "pointer"
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteCar?.(c)}
                  style={{
                    padding: "10px 14px",
                    border: "none",
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.08)",
                    color: "#fecaca",
                    fontWeight: 700,
                    cursor: "pointer"
                  }}
                >
                  Delete
                </button>
              </div>
            ) : (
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
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

const searchStyles = {
  shell: {
    display: "grid",
    gap: 10,
    padding: 14,
    width: "100%",
    boxSizing: "border-box",
    borderRadius: 18,
    border: "1px solid rgba(212,175,55,0.18)",
    background: "linear-gradient(180deg, rgba(10,10,10,0.98), rgba(24,24,24,0.95))"
  },
  heroRow: {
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
    margin: "4px 0 0",
    color: "#f8fafc",
    fontSize: 18,
    lineHeight: 1.2
  },
  badge: {
    padding: "7px 10px",
    borderRadius: 999,
    background: "rgba(212,175,55,0.12)",
    border: "1px solid rgba(212,175,55,0.18)",
    color: "#e5e7eb",
    fontSize: 12,
    fontWeight: 800
  },
  bar: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    boxSizing: "border-box",
    minHeight: 48,
    padding: "0 14px",
    borderRadius: 999,
    border: "1px solid rgba(212,175,55,0.18)",
    background: "rgba(255,255,255,0.04)"
  },
  icon: {
    color: "#d4af37",
    fontSize: 18,
    lineHeight: 1
  },
  input: {
    flex: 1,
    minWidth: 0,
    border: 0,
    outline: 0,
    background: "transparent",
    color: "#f8fafc",
    fontSize: 15,
    lineHeight: 1.2
  },
  clearButton: {
    border: "1px solid rgba(212,175,55,0.2)",
    borderRadius: 999,
    background: "rgba(212,175,55,0.12)",
    color: "#f8fafc",
    padding: "8px 12px",
    fontWeight: 800,
    cursor: "pointer"
  }
};

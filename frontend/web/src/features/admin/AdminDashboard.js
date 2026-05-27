import { useEffect, useState } from "react";

const API_BASE = "";

const styles = {
  header: {
    display: "grid",
    gap: "0.5rem"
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
  wrapper: {
    marginTop: "0.875rem",
    display: "grid",
    gap: "0.875rem"
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "0.75rem"
  },
  card: {
    padding: "0.875rem",
    borderRadius: "0.75rem",
    border: "1px solid rgba(212, 175, 55, 0.24)",
    background: "linear-gradient(135deg, rgba(212,175,55,0.14), rgba(255,255,255,0.95))"
  },
  label: {
    margin: 0,
    fontSize: "0.8125rem",
    color: "#4b5563"
  },
  value: {
    margin: "0.375rem 0 0",
    fontSize: "1.75rem",
    fontWeight: 800,
    color: "#111111"
  },
  tableWrap: {
    borderRadius: 12,
    border: "1px solid rgba(212, 175, 55, 0.24)",
    overflow: "hidden",
    background: "#ffffff"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    color: "#111111"
  },
  th: {
    textAlign: "left",
    padding: "0.625rem 0.75rem",
    background: "#f8fafc",
    fontSize: "0.8125rem"
  },
  td: {
    padding: "0.625rem 0.75rem",
    borderTop: "1px solid #e5e7eb",
    fontSize: "0.875rem"
  },
  status: {
    margin: 0,
    padding: "0.625rem 0.75rem",
    borderRadius: "0.625rem",
    fontSize: "0.875rem",
    border: "1px solid rgba(212, 175, 55, 0.28)",
    background: "#f8fafc",
    color: "#111111"
  }
};

function formatDate(value) {
  if (!value) {
    return "-";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString();
}

export default function AdminDashboard({ requesterEmail }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `${API_BASE}/api/admin/dashboard?email=${encodeURIComponent(requesterEmail || "")}`
        );

        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload.message || "Failed to load admin dashboard.");
        }

        if (!cancelled) {
          setData(payload);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to connect to admin endpoint.");
          setData(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, [requesterEmail]);

  if (loading) {
    return <p style={styles.status}>Loading admin dashboard...</p>;
  }

  if (error) {
    return <p style={styles.status}>{error}</p>;
  }

  if (!data) {
    return <p style={styles.status}>No admin data returned.</p>;
  }

  return (
    <section style={styles.wrapper}>
      <header style={styles.header}>
        <h1 style={styles.title}>Admin Dashboard</h1>
        <p style={styles.copy}>
          Review the system overview, verify recent account activity, and keep an eye on the rental inventory from a single control panel.
        </p>
      </header>

      <div style={styles.cards}>
        <div style={styles.card}>
          <p style={styles.label}>Total Users</p>
          <p style={styles.value}>{data.totalUsers ?? 0}</p>
        </div>
        <div style={styles.card}>
          <p style={styles.label}>Total Cars</p>
          <p style={styles.value}>{data.totalCars ?? 0}</p>
        </div>
        <div style={styles.card}>
          <p style={styles.label}>Total Bookings</p>
          <p style={styles.value}>{data.totalBookings ?? 0}</p>
        </div>
      </div>

      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Recent User</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Role</th>
              <th style={styles.th}>Created</th>
            </tr>
          </thead>
          <tbody>
            {(data.recentUsers || []).map((user) => (
              <tr key={`${user.email}-${user.createdAt || "none"}`}>
                <td style={styles.td}>{user.name}</td>
                <td style={styles.td}>{user.email}</td>
                <td style={styles.td}>{user.role}</td>
                <td style={styles.td}>{formatDate(user.createdAt)}</td>
              </tr>
            ))}
            {(data.recentUsers || []).length === 0 ? (
              <tr>
                <td style={styles.td} colSpan={4}>No users found.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}
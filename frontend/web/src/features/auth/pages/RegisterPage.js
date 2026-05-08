import { useState } from "react";

const API_URL = "/api/auth/register";

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  label: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    fontSize: "14px",
    color: "#f8fafc",
    fontWeight: 600
  },
  input: {
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.06)",
    fontSize: "14px",
    outline: "none",
    background: "rgba(255,255,255,0.02)",
    color: "#f8fafc"
  },
  button: {
    marginTop: "8px",
    padding: "12px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontSize: "15px",
    fontWeight: 700,
    cursor: "pointer"
  },
  message: {
    margin: 0,
    padding: "10px 12px",
    borderRadius: "10px",
    fontSize: "14px"
  },
  hint: {
    margin: 0,
    fontSize: "13px",
    color: "#4b5563"
  }
};

function RegisterPage({ onRegistered }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "CUSTOMER"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback({ type: "", message: "" });

    try {
      const payload = {
        name: formData.name.trim().replace(/\s+/g, " "),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role: formData.role
      };

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(data.message || "We couldn't create your account right now. Please try again.");
      }

      setFeedback({
        type: "success",
        message: `${data.message || "Your account has been created."} Redirecting to sign in...`
      });
      setFormData({ name: "", email: "", password: "", role: "CUSTOMER" });

      if (onRegistered) {
        setTimeout(() => {
          onRegistered();
        }, 900);
      }
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.message || "Unable to connect to the backend."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form} aria-label="Registration form">
      <label style={styles.label}>
        Full Name
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          style={styles.input}
          autoComplete="name"
          required
        />
      </label>

      <label style={styles.label}>
        Email
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="name@example.com"
          style={styles.input}
          autoComplete="email"
          required
        />
      </label>

      <label style={styles.label}>
        Password
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Create a password"
          style={styles.input}
          autoComplete="new-password"
          minLength={8}
          required
        />
      </label>

      <p style={styles.hint}>Use at least 8 characters. A mix of letters, numbers, and symbols is recommended.</p>
      <label style={styles.label}>
        Role
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          style={styles.input}
          required
        >
          <option value="CUSTOMER">Customer</option>
          <option value="CAR_OWNER">Car Owner</option>
          <option value="ADMINISTRATOR">Administrator</option>
        </select>
      </label>

      {feedback.message ? (
        <p
          role="status"
          style={{
            ...styles.message,
            background: feedback.type === "success" ? "#f8fafc" : "#f3f4f6",
            color: feedback.type === "success" ? "#111111" : "#7f1d1d",
            border: "1px solid rgba(212, 175, 55, 0.28)"
          }}
        >
          {feedback.message}
        </p>
      ) : null}

      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? "Creating account..." : "Create Account"}
      </button>
    </form>
  );
}

export default RegisterPage;
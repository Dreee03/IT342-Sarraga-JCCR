import { useState } from "react";

const API_URL = "/api/auth/login";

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
  }
};

function LoginPage({ onLoginSuccess }) {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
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
      const trimmedEmail = formData.email.trim().toLowerCase();
      const payload = {
        email: trimmedEmail,
        password: formData.password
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
        throw new Error(data.message || "Sign-in failed. Please verify your credentials and try again.");
      }

      setFeedback({ type: "success", message: data.message || "You're signed in and ready to book." });
      setFormData({ email: trimmedEmail, password: "" });

      if (onLoginSuccess) {
        onLoginSuccess(trimmedEmail, data.role || "CUSTOMER");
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
    <form onSubmit={handleSubmit} style={styles.form} aria-label="Login form">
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
          placeholder="Enter your password"
          style={styles.input}
          autoComplete="current-password"
          required
        />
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
        {isSubmitting ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}

export default LoginPage;
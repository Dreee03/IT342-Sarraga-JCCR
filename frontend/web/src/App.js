import { useMemo, useState } from "react";

const API_BASE = process.env.REACT_APP_API_BASE_URL || "http://localhost:8080";

function App() {
  const [mode, setMode] = useState("login");
  const [loggedInEmail, setLoggedInEmail] = useState("");

  const authTitle = useMemo(() => {
    return mode === "login" ? "Welcome Back" : "Join JCCR Elite";
  }, [mode]);

  const handleLoginSuccess = (email) => {
    setLoggedInEmail(email);
  };

  const handleLogout = () => {
    setLoggedInEmail("");
    setMode("login");
  };

  return (
    <main className="page-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <section className="auth-stage">
        <aside className="brand-column">
          <p className="eyebrow">JCCR Car Rental</p>
          <h1 className="brand-title">Luxury Mobility, Engineered for Trust.</h1>
          <p className="brand-copy">
            A premium digital front desk for your car rental platform. Register and
            login are connected directly to your Spring Boot backend.
          </p>
          <div className="brand-kpis">
            <div>
              <p>Security</p>
              <strong>BCrypt Passwords</strong>
            </div>
            <div>
              <p>Auth API</p>
              <strong>/api/auth/*</strong>
            </div>
          </div>
        </aside>

        <article className="auth-card">
          {loggedInEmail ? (
            <Dashboard email={loggedInEmail} onLogout={handleLogout} />
          ) : (
            <>
              <div className="card-header">
                <h2>{authTitle}</h2>
                <p>
                  {mode === "login"
                    ? "Access your reservation workspace."
                    : "Create your account in less than a minute."}
                </p>
              </div>

              <div className="mode-switch">
                <button
                  type="button"
                  className={mode === "login" ? "active" : ""}
                  onClick={() => setMode("login")}
                >
                  Login
                </button>
                <button
                  type="button"
                  className={mode === "register" ? "active" : ""}
                  onClick={() => setMode("register")}
                >
                  Register
                </button>
              </div>

              {mode === "login" ? (
                <LoginForm apiBase={API_BASE} onSuccess={handleLoginSuccess} />
              ) : (
                <RegisterForm apiBase={API_BASE} onSuccess={() => setMode("login")} />
              )}
            </>
          )}
        </article>
      </section>
    </main>
  );
}

function LoginForm({ apiBase, onSuccess }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(`${apiBase}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email.trim().toLowerCase(),
          password: form.password
        })
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Invalid email or password.");
      }

      setStatus({ type: "success", message: data.message });
      onSuccess(form.email.trim().toLowerCase());
      setForm((prev) => ({ ...prev, password: "" }));
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Connection error." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <label>
        Email
        <input
          type="email"
          value={form.email}
          onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
          placeholder="you@example.com"
          required
        />
      </label>

      <label>
        Password
        <input
          type="password"
          value={form.password}
          onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
          placeholder="Enter your password"
          required
        />
      </label>

      {status.message ? <StatusBanner type={status.type} message={status.message} /> : null}

      <button type="submit" className="primary" disabled={loading}>
        {loading ? "Signing In..." : "Enter Dashboard"}
      </button>
    </form>
  );
}

function RegisterForm({ apiBase, onSuccess }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(`${apiBase}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim().replace(/\s+/g, " "),
          email: form.email.trim().toLowerCase(),
          password: form.password
        })
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Registration failed.");
      }

      setStatus({ type: "success", message: `${data.message} You can login now.` });
      setForm({ name: "", email: "", password: "" });
      setTimeout(onSuccess, 1000);
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Connection error." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <label>
        Full Name
        <input
          type="text"
          value={form.name}
          onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
          placeholder="Andre Sarraga"
          required
        />
      </label>

      <label>
        Email
        <input
          type="email"
          value={form.email}
          onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
          placeholder="you@example.com"
          required
        />
      </label>

      <label>
        Password
        <input
          type="password"
          value={form.password}
          onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
          placeholder="Minimum 8 characters"
          minLength={8}
          required
        />
      </label>

      {status.message ? <StatusBanner type={status.type} message={status.message} /> : null}

      <button type="submit" className="primary" disabled={loading}>
        {loading ? "Creating Account..." : "Create Account"}
      </button>
    </form>
  );
}

function Dashboard({ email, onLogout }) {
  return (
    <div className="dashboard">
      <p className="eyebrow">Authentication Complete</p>
      <h2>Welcome, {email}</h2>
      <p>
        You are now inside the JCCR workspace. This confirms successful login using
        backend validation and database credentials.
      </p>
      <button type="button" className="primary" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}

function StatusBanner({ type, message }) {
  return <p className={`status ${type}`}>{message}</p>;
}

export default App;

function AuthTabs({ page, setPage }) {
  return (
    <div className="lux-tabs" role="tablist" aria-label="Authentication tabs">
      <span className={`lux-tab-indicator ${page === "register" ? "register" : "login"}`} aria-hidden="true" />
      <button
        type="button"
        onClick={() => setPage("login")}
        className={`lux-tab-btn ${page === "login" ? "active" : ""}`}
        role="tab"
        aria-selected={page === "login"}
      >
        Login
      </button>

      <button
        type="button"
        onClick={() => setPage("register")}
        className={`lux-tab-btn ${page === "register" ? "active" : ""}`}
        role="tab"
        aria-selected={page === "register"}
      >
        Register
      </button>
    </div>
  );
}

export default AuthTabs;
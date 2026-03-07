function AuthTabs({ page, setPage }) {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <button
        onClick={() => setPage("login")}
        style={{
          flex: 1,
          padding: "10px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          background: page === "login" ? "#2563eb" : "#e5e7eb",
          color: page === "login" ? "#ffffff" : "#000000"
        }}
      >
        Login
      </button>

      <button
        onClick={() => setPage("register")}
        style={{
          flex: 1,
          padding: "10px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          background: page === "register" ? "#2563eb" : "#e5e7eb",
          color: page === "register" ? "#ffffff" : "#000000"
        }}
      >
        Register
      </button>
    </div>
  );
}

export default AuthTabs;
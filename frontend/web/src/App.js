import { useState } from "react";
import Login from "./pages/LoginPage";
import Register from "./pages/Register";
import AuthTabs from "./components/AuthTabs";

const dashboardStyles = {
  wrapper: {
    textAlign: "left",
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },
  card: {
    padding: "16px",
    borderRadius: "10px",
    background: "#eff6ff",
    color: "#1e3a8a"
  },
  button: {
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer"
  }
};

function App() {
const [page, setPage] = useState("login");
const [loggedInUser, setLoggedInUser] = useState(null);

const handleLoginSuccess = (email) => {
setLoggedInUser(email);
};

const handleLogout = () => {
setLoggedInUser(null);
setPage("login");
};

return (
<div
style={{
display: "flex",
justifyContent: "center",
alignItems: "center",
minHeight: "100vh",
background: "#0f172a"
}}
>
<div
style={{
background: "#ffffff",
padding: "30px",
borderRadius: "12px",
width: "360px",
boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
}}
>
<h2 style={{ textAlign: "center", marginBottom: "20px" }}>
JCCR Car Rental
</h2>
    {loggedInUser ? (
      <div style={dashboardStyles.wrapper}>
        <div style={dashboardStyles.card}>
          <h3 style={{ marginTop: 0, marginBottom: "8px" }}>Welcome to JCCR Car Rental</h3>
          <p style={{ margin: 0 }}>Logged in as {loggedInUser}</p>
        </div>
        <div style={dashboardStyles.card}>
          <p style={{ marginTop: 0, marginBottom: "8px" }}>You have successfully entered the system.</p>
          <p style={{ margin: 0 }}>Phase 1 authentication is active and connected to the database.</p>
        </div>
        <button type="button" style={dashboardStyles.button} onClick={handleLogout}>
          Logout
        </button>
      </div>
    ) : (
      <>
        <AuthTabs page={page} setPage={setPage} />
        {page === "login" ? (
          <Login onLoginSuccess={handleLoginSuccess} />
        ) : (
          <Register onRegistered={() => setPage("login")} />
        )}
      </>
    )}
  </div>
</div>
);
}

export default App;
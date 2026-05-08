import { useState } from "react";
import LandingPage from "./features/landing/LandingPage";
import AuthTabs from "./features/auth/components/AuthTabs";
import LoginPage from "./features/auth/pages/LoginPage";
import RegisterPage from "./features/auth/pages/RegisterPage";
import DashboardPage from "./features/dashboard/DashboardPage";
import { authShellStyles } from "./features/auth/AuthShellStyles";

function App() {
  const [page, setPage] = useState("landing");
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [loggedInRole, setLoggedInRole] = useState(null);

  const handleLoginSuccess = (email, role) => {
    setLoggedInUser(email);
    setLoggedInRole(role);
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setLoggedInRole(null);
    setPage("landing");
  };

  const openLogin = () => setPage("login");
  const openRegister = () => setPage("register");
  const openLanding = () => setPage("landing");

  if (loggedInUser) {
    return <DashboardPage userEmail={loggedInUser} userRole={loggedInRole || "CUSTOMER"} onLogout={handleLogout} />;
  }

  if (page === "landing") {
    return <LandingPage onLoginClick={openLogin} onSignUpClick={openRegister} />;
  }

  return (
    <div style={authShellStyles.app}>
      <div style={authShellStyles.shell}>
        <section style={authShellStyles.panel}>
          <button
            type="button"
            onClick={openLanding}
            style={{
              marginBottom: "18px",
              border: "none",
              background: "transparent",
              color: "#b58c1d",
              fontWeight: 700,
              cursor: "pointer",
              padding: 0,
              textAlign: "left"
            }}
          >
            Back to landing
          </button>
          <AuthTabs page={page} setPage={setPage} />
          {page === "login" ? (
            <LoginPage onLoginSuccess={handleLoginSuccess} />
          ) : (
            <RegisterPage onRegistered={() => setPage("login")} />
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
import { useState, useEffect } from "react";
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

  // Restore session and page state on app mount
  useEffect(() => {
    const savedEmail = localStorage.getItem("jccr_userEmail");
    const savedRole = localStorage.getItem("jccr_userRole");
    if (savedEmail && savedRole) {
      setLoggedInUser(savedEmail);
      setLoggedInRole(savedRole);
    } else {
      const savedPage = localStorage.getItem("jccr_page");
      if (savedPage) {
        setPage(savedPage);
      }
    }
  }, []);

  const handleLoginSuccess = (email, role) => {
    setLoggedInUser(email);
    setLoggedInRole(role);
    localStorage.setItem("jccr_userEmail", email);
    localStorage.setItem("jccr_userRole", role);
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setLoggedInRole(null);
    setPage("landing");
    localStorage.removeItem("jccr_userEmail");
    localStorage.removeItem("jccr_userRole");
  };

  const openLogin = () => {
    setPage("login");
    localStorage.setItem("jccr_page", "login");
  };
  const openRegister = () => {
    setPage("register");
    localStorage.setItem("jccr_page", "register");
  };
  const openLanding = () => {
    setPage("landing");
    localStorage.setItem("jccr_page", "landing");
  };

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
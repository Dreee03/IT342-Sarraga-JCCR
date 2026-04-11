import { useState } from "react";
import Login from "./pages/LoginPage";
import Register from "./pages/Register";
import AuthTabs from "./components/AuthTabs";
import MarketplaceDashboard from "./components/MarketplaceDashboard";

function App() {
  const [page, setPage] = useState("login");
  const [loggedInUser, setLoggedInUser] = useState(null);
  const isAuthenticated = Boolean(loggedInUser);

  const handleLoginSuccess = (user) => {
    setLoggedInUser(user);
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setPage("login");
  };

  return (
    <main className={`lux-shell ${isAuthenticated ? "market-live" : ""}`}>
      <section className="lux-halo" />

      <section className={`lux-stage ${isAuthenticated ? "market-live" : ""}`}>
        {!isAuthenticated ? (
          <div className="lux-brand-block">
            <p className="lux-kicker">Premium Mobility Platform</p>
            <h1>JCCR Car Rental</h1>
            <p className="lux-subcopy">
              Elegant booking experiences, secured authentication, and a polished client dashboard.
            </p>
          </div>
        ) : null}

        <div className={`lux-panel ${isAuthenticated ? "market-live" : ""}`}>
          <svg className="lux-panel-ornament" viewBox="0 0 220 220" aria-hidden="true">
            <circle cx="110" cy="110" r="92" />
            <circle cx="110" cy="110" r="66" />
            <path d="M36 110h148M110 36v148" />
          </svg>

          {loggedInUser ? (
            <MarketplaceDashboard user={loggedInUser} onLogout={handleLogout} />
          ) : (
            <>
              <AuthTabs page={page} setPage={setPage} />
              <div key={page} className={`lux-auth-switch ${page}`}>
                {page === "login" ? (
                  <Login onLoginSuccess={handleLoginSuccess} />
                ) : (
                  <Register onRegistered={() => setPage("login")} />
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
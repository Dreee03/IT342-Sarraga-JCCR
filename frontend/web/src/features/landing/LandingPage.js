import "./LandingPage.css";

const FEATURE_ITEMS = [
  { key: "fleet", title: "Verified Fleet", subtitle: "Clean cars, clear pricing" },
  { key: "pickup", title: "Flexible Pickup", subtitle: "Airport, city, or doorstep" },
  { key: "support", title: "24/7 Support", subtitle: "Real people, fast response" }
];

const TRUST_BADGES = ["Instant confirmation", "Free cancellation", "Full insurance options"];

function Icon({ name }) {
  if (name === "fleet") {
    return (
      <svg viewBox="0 0 24 24" className="landing-icon-svg" aria-hidden>
        <rect x="1" y="6" width="20" height="8" rx="2" strokeOpacity="0.9" />
        <circle cx="7" cy="16" r="1.6" />
        <circle cx="17" cy="16" r="1.6" />
        <path d="M3 8v-2a2 2 0 0 1 2-2h3" />
      </svg>
    );
  }
  if (name === "pickup") {
    return (
      <svg viewBox="0 0 24 24" className="landing-icon-svg" aria-hidden>
        <path d="M12 2C8.1 2 5 5.1 5 9c0 5.3 7 13 7 13s7-7.7 7-13c0-3.9-3.1-7-7-7z" />
        <circle cx="12" cy="9" r="2.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="landing-icon-svg" aria-hidden>
      <path d="M18 8a6 6 0 1 1-12 0" />
      <path d="M6 22v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
    </svg>
  );
}

function LandingPage({ onLoginClick, onSignUpClick }) {
  return (
    <div className="landing-page">
      <div className="landing-shell">
        <header className="landing-nav">
          <div className="landing-brand">
            <img src="/logo192.png" alt="JCCR logo" className="landing-brand-mark" />
            <div>
              <p className="landing-brand-title">JCCR</p>
              <p className="landing-brand-subtitle">Premium rentals</p>
            </div>
          </div>

          <div className="landing-nav-actions">
            <button type="button" onClick={onLoginClick} className="btn btn-ghost landing-action-btn">
              Log In
            </button>
            <button type="button" onClick={onSignUpClick} className="btn btn-primary landing-action-btn">
              Sign Up
            </button>
          </div>
        </header>

        <main className="landing-hero-grid">
          <section className="landing-hero-left">
            <p className="landing-eyebrow">Johan's Cheap Car Rentals</p>
            <h1 className="landing-hero-title">Find the right car for every trip.</h1>
            <p className="landing-hero-copy">
              Compare verified cars, choose your pickup point, and book a clean, road-ready vehicle in minutes.
            </p>

            <div className="landing-trust-row" aria-label="Rental highlights">
              {TRUST_BADGES.map((badge) => (
                <span key={badge} className="landing-trust-badge">
                  {badge}
                </span>
              ))}
            </div>

            <div className="landing-booking-strip" aria-label="Search for available cars">
              <label className="landing-booking-field">
                <span>Pickup location</span>
                <input type="text" defaultValue="Makati CBD" />
              </label>
              <label className="landing-booking-field">
                <span>Pickup date</span>
                <input type="date" />
              </label>
              <label className="landing-booking-field">
                <span>Vehicle type</span>
                <select defaultValue="SUV">
                  <option>Sedan</option>
                  <option>SUV</option>
                  <option>Luxury</option>
                  <option>Van</option>
                </select>
              </label>

              <button type="button" className="landing-booking-btn">
                Search cars
              </button>
            </div>

            <div className="landing-vehicle-zone" aria-hidden>
              <div className="landing-vehicle-label">
                <span>Featured today</span>
                <strong>BMW X5 xDrive</strong>
              </div>

              <div className="landing-vehicle-glow" />
              <div className="landing-road" />

              <div className="landing-car-stage">
                <div className="landing-car-shadow" />
                <div className="landing-car">
                  <span className="landing-car-body" />
                  <span className="landing-car-cabin" />
                  <span className="landing-car-window landing-car-window-front" />
                  <span className="landing-car-window landing-car-window-rear" />
                  <span className="landing-car-headlight landing-car-headlight-front" />
                  <span className="landing-car-headlight landing-car-headlight-rear" />
                  <span className="landing-car-wheel landing-car-wheel-front" />
                  <span className="landing-car-wheel landing-car-wheel-rear" />
                </div>
              </div>

              <div className="landing-vehicle-specs">
                <div>
                  <span>From</span>
                  <strong>PHP 8,800 / day</strong>
                </div>
                <div>
                  <span>Transmission</span>
                  <strong>Automatic</strong>
                </div>
                <div>
                  <span>Seats</span>
                  <strong>7 passengers</strong>
                </div>
              </div>
            </div>
          </section>

          <aside className="landing-feature-stack">
            <article className="landing-feature-card landing-feature-card-featured">
              <div className="landing-feature-copy">
                <p className="landing-feature-label">Featured rental</p>
                <h2>BMW X5 xDrive 30d</h2>
                <p>Premium SUV for family trips, airport runs, and weekend road travel.</p>
              </div>
              <div className="landing-feature-pricing">
                <strong>PHP 8,800</strong>
                <span>/ day</span>
              </div>
            </article>

            {FEATURE_ITEMS.map((item) => (
              <article key={item.key} className="landing-feature-card">
                <div className="landing-icon-wrap">
                  <Icon name={item.key} />
                </div>
                <div className="landing-feature-copy">
                  <h2>{item.title}</h2>
                  <p>{item.subtitle}</p>
                </div>
              </article>
            ))}
          </aside>
        </main>
      </div>
    </div>
  );
}

export default LandingPage;
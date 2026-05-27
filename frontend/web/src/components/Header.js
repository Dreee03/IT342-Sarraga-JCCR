import React, { useEffect, useMemo, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const navItems = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Booking", to: "/booking" },
  { label: "Destinations", to: "/destinations" }
];

export default function Header({ user, onLogout, selectedLocation = "All Locations", locationOptions = [], onLocationChange = () => {}, pendingCount = 0 }) {
  const navigate = useNavigate();
  const menuRef = useRef(null);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 720 : false);
  const [isPhone, setIsPhone] = useState(typeof window !== "undefined" ? window.innerWidth < 420 : false);
  const currentUser = user || { email: "Guest user", role: "CUSTOMER" };
  const accountName = useMemo(() => {
    const email = String(currentUser.email || "Guest user");
    const prefix = email.split("@")[0] || email;
    return prefix
      .split(/[._-]/)
      .filter(Boolean)
      .map((part) => part[0]?.toUpperCase())
      .join("")
      .slice(0, 2) || "U";
  }, [currentUser.email]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setIsAccountMenuOpen(false);
      }
    };

    const onResize = () => {
      setIsMobile(window.innerWidth < 720);
      setIsPhone(window.innerWidth < 420);
    };

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const handleLogout = () => {
    onLogout?.();
    navigate("/", { replace: true });
  };

  const openRoute = (to) => {
    setIsAccountMenuOpen(false);
    navigate(to);
  };

  return (
    <header style={styles.nav}>
      <div style={styles.brandArea}>
        <div style={styles.brand}>
          <img src="/logo192.png" alt="JCCR logo" style={styles.logo} />
          <div style={styles.brandCopy}>
            <p style={styles.brandName}>JCCR</p>
            <p style={styles.brandMeta}>Johan's Cheap Car Rentals</p>
          </div>
        </div>

        {/* location selector removed - UI simplified per request */}
      </div>

      <nav style={styles.navLinks} aria-label="Primary navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => ({
              ...styles.navLink,
              ...(isActive ? styles.navLinkActive : {})
            })}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div style={styles.userArea} ref={menuRef}>
        <button
          type="button"
          onClick={() => setIsAccountMenuOpen((current) => !current)}
          style={{
            ...styles.avatarButton,
            width: isPhone ? "3rem" : isMobile ? "3.25rem" : styles.avatarButton.width,
            height: isPhone ? "3rem" : isMobile ? "3.25rem" : styles.avatarButton.height,
            padding: isPhone ? 2 : 0
          }}
          aria-label="Open account menu"
          aria-expanded={isAccountMenuOpen}
          aria-haspopup="menu"
        >
          <span style={{ ...styles.avatarCircle, fontSize: isPhone ? "0.85rem" : styles.avatarCircle.fontSize }}>{accountName}</span>
          {pendingCount > 0 ? (
            <div style={{ ...styles.pendingBadge, minWidth: isPhone ? "22px" : styles.pendingBadge.minWidth, height: isPhone ? "22px" : styles.pendingBadge.height, fontSize: isPhone ? "0.6rem" : styles.pendingBadge.fontSize }} title={`${pendingCount} pending reservation${pendingCount > 1 ? "s" : ""}`}>
              {pendingCount}
            </div>
          ) : null}
        </button>

        {isAccountMenuOpen ? (
          <div
            style={{
              ...styles.accountMenu,
              ...(isMobile
                ? { left: "8px", right: "8px", minWidth: "auto", width: "calc(100% - 16px)", top: "calc(100% + 0.5rem)" }
                : {})
            }}
            role="menu"
            aria-label="Account menu"
          >
            <div style={styles.accountMenuHeader}>
              <strong style={styles.accountMenuName}>{currentUser.email}</strong>
              <span style={styles.accountMenuRole}>{String(currentUser.role || "CUSTOMER").toUpperCase()}</span>
            </div>
            <button type="button" style={styles.accountMenuItem} onClick={() => openRoute("/profile")} role="menuitem">
              My Profile
            </button>
            <button type="button" style={styles.accountMenuItem} onClick={() => openRoute("/support")} role="menuitem">
              Support
            </button>
            <button type="button" style={{ ...styles.accountMenuItem, ...styles.accountMenuItemDanger }} onClick={handleLogout} role="menuitem">
              Logout
            </button>
          </div>
        ) : null}
      </div>
    </header>
  );
}

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 30,
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "1rem",
    padding: "1rem clamp(1rem, 2vw, 1.5rem)",
    borderRadius: 0,
    border: "none",
    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
    background: "rgba(12, 12, 12, 0.94)",
    backdropFilter: "blur(18px)",
    boxShadow: "none"
  },
  brandArea: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    minWidth: 0,
    flex: "1 1 0%"
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    minWidth: 0
  },
  mark: {
    width: "2.625rem",
    height: "2.625rem",
    borderRadius: "0.875rem",
    display: "grid",
    placeItems: "center",
    background: "linear-gradient(135deg, #f97316, #fb923c)",
    color: "#111111",
    fontWeight: 900,
    flexShrink: 0,
    boxShadow: "0 12px 28px rgba(249, 115, 22, 0.22)"
  },
  logo: {
    width: "2.625rem",
    height: "2.625rem",
    objectFit: "cover",
    borderRadius: "0.5rem",
    flexShrink: 0,
    boxShadow: "0 12px 28px rgba(0,0,0,0.25)"
  },
  brandCopy: {
    display: "grid",
    gap: "2px",
    minWidth: 0
  },
  brandName: {
    margin: 0,
    fontSize: "1rem",
    fontWeight: 800,
    letterSpacing: "-0.02em",
    color: "#f8fafc"
  },
  brandMeta: {
    margin: 0,
    fontSize: "0.75rem",
    color: "#9ca3af"
  },
  /* location selector removed */
  locationLabel: {
    fontSize: "0.6875rem",
    color: "#9ca3af",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    fontWeight: 700
  },
  locationSelect: {
    width: "100%",
    borderRadius: "0.75rem",
    border: "1px solid rgba(249, 115, 22, 0.2)",
    background: "rgba(255, 255, 255, 0.05)",
    color: "#f8fafc",
    padding: "0.625rem 0.75rem",
    outline: "none"
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
    flexWrap: "nowrap",
    justifyContent: "center",
    flex: "1 1 0%",
    minWidth: 0,
    overflowX: "auto"
  },
  navLink: {
    border: "1px solid transparent",
    borderRadius: "999px",
    padding: "0.625rem 0.875rem",
    background: "transparent",
    color: "#e5e7eb",
    fontWeight: 700,
    textDecoration: "none",
    whiteSpace: "nowrap"
  },
  navLinkActive: {
    border: "1px solid rgba(249, 115, 22, 0.34)",
    background: "rgba(249, 115, 22, 0.14)",
    color: "#fff7ed"
  },
  userArea: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "0.75rem",
    flex: "1 1 0%",
    minWidth: 0,
    position: "relative"
  },
  avatarButton: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "3rem",
    height: "3rem",
    borderRadius: "999px",
    border: "1px solid rgba(249, 115, 22, 0.2)",
    background: "rgba(255, 255, 255, 0.04)",
    cursor: "pointer",
    padding: 0
  },
  avatarCircle: {
    width: "100%",
    height: "100%",
    borderRadius: "999px",
    display: "grid",
    placeItems: "center",
    background: "linear-gradient(135deg, #f97316, #fb923c)",
    color: "#111111",
    fontWeight: 900,
    fontSize: "0.9rem"
  },
  pendingBadge: {
    position: "absolute",
    top: "-0.35rem",
    right: "-0.35rem",
    minWidth: "28px",
    height: "28px",
    borderRadius: "999px",
    background: "linear-gradient(135deg, #ef4444, #f97316)",
    color: "#fff",
    display: "grid",
    placeItems: "center",
    fontWeight: 800,
    fontSize: "0.75rem",
    boxShadow: "0 6px 18px rgba(249,115,22,0.18)",
    padding: "0 8px"
  },
  accountMenu: {
    position: "absolute",
    top: "calc(100% + 0.75rem)",
    right: 0,
    minWidth: "16rem",
    padding: "0.85rem",
    borderRadius: "1rem",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    background: "rgba(18, 18, 18, 0.98)",
    boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35)",
    zIndex: 40,
    display: "grid",
    gap: "0.5rem"
  },
  accountMenuHeader: {
    display: "grid",
    gap: "0.2rem",
    padding: "0.35rem 0.45rem 0.55rem",
    borderBottom: "1px solid rgba(255, 255, 255, 0.08)"
  },
  accountMenuName: {
    color: "#f8fafc",
    fontSize: "0.95rem"
  },
  accountMenuRole: {
    color: "#9ca3af",
    fontSize: "0.75rem",
    fontWeight: 700,
    letterSpacing: "0.08em"
  },
  accountMenuItem: {
    width: "100%",
    textAlign: "left",
    border: "none",
    borderRadius: "0.8rem",
    background: "transparent",
    color: "#e5e7eb",
    padding: "0.8rem 0.85rem",
    fontWeight: 700,
    cursor: "pointer"
  },
  accountMenuItemDanger: {
    color: "#fca5a5"
  },
  userInfo: {
    display: "none"
  },
  userText: {
    display: "none"
  },
  logoutBtn: {
    display: "none"
  }
};

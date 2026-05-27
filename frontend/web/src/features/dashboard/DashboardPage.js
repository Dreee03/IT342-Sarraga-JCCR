import { useMemo, useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import BookingModal from "../../components/BookingModal";
import BookingPage from "../rental/pages/BookingPage";
import DestinationsPage from "../rental/pages/DestinationsPage";
import CalendarPage from "../rental/pages/CalendarPage";
import LivePickupsPage from "../rental/pages/LivePickupsPage";
import FleetManagementPage from "../rental/pages/FleetManagementPage";
import ProfilePage from "../profile/ProfilePage";
import AdminDashboard from "../admin/AdminDashboard";
import DashboardHub from "./DashboardHub";
import api from "../../lib/api";

const featuredVehicles = [];

const locationByModel = {
  "BMW M3 Series Limited": "Makati CBD",
  "BMW X3 Sport Package": "Bonifacio Global City",
  "Porsche Carrera GT 911": "Alabang, Muntinlupa",
  "BMW Deleo Liana": "Pasig City",
  "Maximuside M3 1494K": "Quezon City",
  "Fiat Kareyhightry": "Taguig City"
};

const toneByModel = {
  "BMW M3 Series Limited": "linear-gradient(135deg, #235d7e, #7fc7ff)",
  "BMW X3 Sport Package": "linear-gradient(135deg, #2f3a4f, #8ca2c7)",
  "Porsche Carrera GT 911": "linear-gradient(135deg, #8f6a00, #ffd84d)",
  "BMW Deleo Liana": "linear-gradient(135deg, #18242f, #5f7188)",
  "Maximuside M3 1494K": "linear-gradient(135deg, #38464d, #a5b7c3)",
  "Fiat Kareyhightry": "linear-gradient(135deg, #3c3025, #a58a5e)"
};

function normalizeVehicle(vehicle, index = 0) {
  const normalizedName = (vehicle.makeModel || "").toUpperCase();
  const category = (vehicle.vehicleType || "").toUpperCase().includes("SUV") || normalizedName.includes("X3") || normalizedName.includes("SUV")
    ? "SUV"
    : normalizedName.includes("PORSCHE") || normalizedName.includes("GT")
      ? "LUXURY"
      : "SEDAN";
  const transmission = vehicle.transmission || (normalizedName.includes("MANUAL") ? "MANUAL" : "AUTOMATIC");
  return {
    id: vehicle.id,
    makeModel: vehicle.makeModel,
    location: locationByModel[vehicle.makeModel] || "Verified pickup area",
    pricePerDay: Number(vehicle.pricePerDay || 0),
    status: "Available",
    category,
    vehicleType: vehicle.vehicleType || category,
    transmission,
    seaters: Number(vehicle.seaters || (category === "SUV" ? 7 : 4)),
    description: vehicle.description || "",
    fuelType: category === "LUXURY" ? "Premium" : "Gasoline",
    tone: toneByModel[vehicle.makeModel] || (featuredVehicles.length ? featuredVehicles[index % featuredVehicles.length].tone : "#222"),
    imageDataUrl: vehicle.imageDataUrl || "",
    latitude: vehicle.latitude,
    longitude: vehicle.longitude
  };
}

function pathToSection(pathname) {
  switch (pathname) {
    case "/dashboard":
      return "dashboard";
    case "/booking":
      return "booking";
    case "/destinations":
      return "destinations";
    case "/fleet":
      return "fleet";
    case "/calendar":
      return "calendar";
    case "/live-pickups":
      return "live-pickups";
    case "/admin":
      return "admin";
    case "/profile":
      return "profile";
    case "/support":
      return "support";
    case "/":
    default:
      return "dashboard";
  }
}

function sectionToPath(section) {
  switch (section) {
    case "dashboard":
      return "/dashboard";
    case "booking":
      return "/booking";
    case "destinations":
      return "/destinations";
    case "fleet":
      return "/fleet";
    case "calendar":
      return "/calendar";
    case "live-pickups":
      return "/live-pickups";
    case "admin":
      return "/admin";
    case "profile":
      return "/profile";
    case "support":
      return "/support";
    default:
      return "/dashboard";
  }
}

const styles = {
  page: {
    minHeight: "100vh",
    color: "#f8fafc",
    background:
      "radial-gradient(circle at top left, rgba(212, 175, 55, 0.12), transparent 28%), radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.04), transparent 18%), linear-gradient(180deg, #070707 0%, #111111 100%)",
    padding: "18px"
  },
  shell: {
    width: "min(100%, 1480px)",
    margin: "0 auto",
    display: "grid",
    gap: "18px"
  },
  nav: {
    position: "sticky",
    top: "18px",
    zIndex: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    padding: "16px 18px",
    borderRadius: "22px",
    border: "1px solid rgba(212, 175, 55, 0.16)",
    background: "rgba(12, 12, 12, 0.78)",
    backdropFilter: "blur(18px)",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.34)"
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    minWidth: 0
  },
  mark: {
    width: "42px",
    height: "42px",
    borderRadius: "14px",
    display: "grid",
    placeItems: "center",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 900,
    flexShrink: 0,
    boxShadow: "0 12px 28px rgba(212, 175, 55, 0.22)"
  },
  brandCopy: {
    display: "grid",
    gap: "2px",
    minWidth: 0
  },
  brandName: {
    margin: 0,
    fontSize: "16px",
    fontWeight: 800,
    letterSpacing: "-0.02em"
  },
  brandMeta: {
    margin: 0,
    fontSize: "12px",
    color: "#9ca3af"
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap"
  },
  navLink: {
    border: "none",
    borderRadius: "999px",
    padding: "10px 14px",
    background: "transparent",
    color: "#e5e7eb",
    fontWeight: 700,
    cursor: "pointer"
  },
  navLinkActive: {
    border: "1px solid rgba(212, 175, 55, 0.32)",
    background: "rgba(212, 175, 55, 0.12)",
    color: "#f8fafc"
  },
  navActions: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginLeft: "auto"
  },
  marketplaceSearchbar: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    width: "100%",
    boxSizing: "border-box",
    height: "48px",
    minHeight: "48px",
    padding: "0 1rem 0 1rem",
    borderRadius: "999px",
    border: "1px solid rgba(212,175,55,0.18)",
    background: "linear-gradient(180deg, rgba(10,10,10,0.98), rgba(24,24,24,0.95))",
    boxShadow: "0 16px 34px rgba(0,0,0,0.28)",
    backdropFilter: "blur(12px)"
  },
  marketplaceSearchIcon: {
    color: "#d4af37",
    fontSize: "1.2rem",
    lineHeight: 1
  },
  searchInput: {
    border: "none",
    outline: "none",
    background: "transparent",
    color: "#f8fafc",
    fontSize: "1rem",
    lineHeight: 1.2,
    width: "100%"
  },
  marketplaceSearchButton: {
    border: "1px solid rgba(212,175,55,0.24)",
    borderRadius: "999px",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 900,
    height: "34px",
    padding: "0 0.9rem",
    fontSize: "0.92rem"
  },
  marketplaceFeatureCard: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.75rem",
    width: "100%",
    boxSizing: "border-box",
    height: "48px",
    minHeight: "48px",
    padding: "0 1rem",
    borderRadius: "1.2rem",
    border: "1px solid rgba(212,175,55,0.16)",
    background: "linear-gradient(135deg, rgba(10,10,10,0.98), rgba(24,24,24,0.92))",
    color: "#d1d5db"
  },
  marketplaceFeatureTitle: {
    margin: 0,
    color: "#f8fafc",
    fontSize: "0.92rem",
    fontWeight: 800,
    whiteSpace: "nowrap"
  },
  marketplaceFeatureText: {
    margin: 0,
    lineHeight: 1.4,
    color: "#9ca3af",
    whiteSpace: "nowrap"
  },
  marketplaceFeatureBadge: {
    borderRadius: "999px",
    border: "1px solid rgba(212,175,55,0.22)",
    background: "rgba(212,175,55,0.12)",
    color: "#f8fafc",
    fontWeight: 800,
    padding: "0.35rem 0.7rem",
    whiteSpace: "nowrap"
  },
  profileChip: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "8px 12px",
    borderRadius: "999px",
    border: "1px solid rgba(212, 175, 55, 0.22)",
    background: "rgba(255, 255, 255, 0.04)"
  },
  profileTrigger: {
    border: "1px solid rgba(212, 175, 55, 0.22)",
    background: "rgba(255, 255, 255, 0.04)",
    cursor: "pointer",
    color: "inherit",
    width: "100%",
    justifyContent: "flex-start"
  },
  userMenu: {
    position: "relative",
    display: "grid",
    gap: "8px"
  },
  profileTriggerLabel: {
    display: "grid",
    gap: "2px",
    textAlign: "left"
  },
  profileTriggerName: {
    margin: 0,
    fontSize: "12px",
    fontWeight: 800,
    color: "#f8fafc"
  },
  profileTriggerRole: {
    margin: 0,
    fontSize: "11px",
    color: "#9ca3af"
  },
  userMenuDropdown: {
    position: "absolute",
    top: "calc(100% + 8px)",
    right: 0,
    minWidth: "220px",
    padding: "8px",
    borderRadius: "18px",
    border: "1px solid rgba(212, 175, 55, 0.18)",
    background: "rgba(10, 10, 10, 0.98)",
    boxShadow: "0 18px 42px rgba(0, 0, 0, 0.42)",
    zIndex: 20,
    display: "grid",
    gap: "8px"
  },
  userMenuItem: {
    border: "none",
    background: "transparent",
    color: "#f8fafc",
    padding: "12px 14px",
    borderRadius: "12px",
    fontWeight: 700,
    textAlign: "left",
    cursor: "pointer"
  },
  userMenuItemDanger: {
    color: "#fca5a5"
  },
  avatar: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    display: "grid",
    placeItems: "center",
    background: "linear-gradient(135deg, #d4af37, #f6e08c)",
    color: "#111111",
    fontWeight: 900,
    flexShrink: 0
  },
  profileText: {
    display: "grid",
    gap: "2px"
  },
  profileName: {
    margin: 0,
    fontSize: "13px",
    fontWeight: 700
  },
  profileRole: {
    margin: 0,
    fontSize: "11px",
    color: "#9ca3af"
  },
  signOutButton: {
    padding: "10px 14px",
    borderRadius: "999px",
    border: "1px solid rgba(212, 175, 55, 0.3)",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 800,
    cursor: "pointer"
  },
  heroGrid: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.65fr) minmax(320px, 0.95fr)",
    gap: "18px"
  },
  heroCard: {
    position: "relative",
    overflow: "hidden",
    padding: "28px",
    borderRadius: "28px",
    border: "1px solid rgba(212, 175, 55, 0.28)",
    background:
      "radial-gradient(circle at top right, rgba(212, 175, 55, 0.16), transparent 30%), linear-gradient(180deg, rgba(16, 16, 16, 0.96), rgba(9, 9, 9, 0.92))",
    boxShadow: "0 26px 80px rgba(0, 0, 0, 0.4)"
  },
  heroEyebrow: {
    margin: 0,
    fontSize: "12px",
    letterSpacing: "0.24em",
    textTransform: "uppercase",
    color: "#d4af37"
  },
  heroTitle: {
    margin: "12px 0 10px",
    fontSize: "clamp(2rem, 3.8vw, 3.8rem)",
    lineHeight: 1,
    letterSpacing: "-0.06em",
    maxWidth: "12ch"
  },
  heroDescription: {
    margin: 0,
    maxWidth: "54ch",
    color: "#d1d5db",
    fontSize: "15px",
    lineHeight: 1.75
  },
  heroActions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "22px"
  },
  primaryButton: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "999px",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 800,
    cursor: "pointer"
  },
  secondaryButton: {
    padding: "12px 18px",
    borderRadius: "999px",
    border: "1px solid rgba(212, 175, 55, 0.3)",
    background: "rgba(255, 255, 255, 0.03)",
    color: "#f8fafc",
    fontWeight: 800,
    cursor: "pointer"
  },
  heroGlow: {
    position: "absolute",
    inset: "auto -14% -22% auto",
    width: "280px",
    height: "280px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(212, 175, 55, 0.28) 0%, rgba(212, 175, 55, 0.05) 48%, transparent 70%)",
    pointerEvents: "none"
  },
  statsPanel: {
    display: "grid",
    gap: "14px"
  },
  statCard: {
    padding: "18px",
    borderRadius: "22px",
    border: "1px solid rgba(212, 175, 55, 0.2)",
    background: "linear-gradient(180deg, rgba(17,24,39,0.98), rgba(31,41,55,0.95))",
    color: "#f8fafc"
  },
  statValue: {
    margin: 0,
    fontSize: "2rem",
    lineHeight: 1,
    fontWeight: 900,
    color: "#f8fafc"
  },
  statLabel: {
    margin: "8px 0 0",
    fontSize: "13px",
    color: "#cbd5e1",
    lineHeight: 1.5
  },
  contentGrid: {
    display: "grid",
    gridTemplateColumns: "minmax(260px, 320px) minmax(0, 1fr)",
    gap: "18px",
    alignItems: "start"
  },
  filterCard: {
    padding: "22px",
    borderRadius: "22px",
    border: "1px solid rgba(212, 175, 55, 0.16)",
    background: "linear-gradient(180deg, rgba(17,24,39,0.98), rgba(31,41,55,0.95))",
    boxShadow: "0 14px 36px rgba(15, 23, 42, 0.18)",
    color: "#f8fafc",
    display: "grid",
    gap: "14px",
    position: "sticky",
    top: "106px"
  },
  filterTitle: {
    margin: 0,
    fontSize: "17px",
    fontWeight: 800,
    color: "#f8fafc"
  },
  filterGroup: {
    display: "grid",
    gap: "10px"
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "13px",
    color: "#e5e7eb",
    fontWeight: 600
  },
  rangeInput: {
    width: "100%",
    accentColor: "#f97316"
  },
  sectionCard: {
    padding: "24px",
    borderRadius: "26px",
    border: "1px solid rgba(212, 175, 55, 0.16)",
    background: "linear-gradient(180deg, rgba(17,24,39,0.98), rgba(31,41,55,0.95))",
    boxShadow: "0 18px 48px rgba(15, 23, 42, 0.18)",
    color: "#f8fafc"
  },
  sectionHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "16px"
  },
  sectionTitle: {
    margin: 0,
    fontSize: "18px",
    fontWeight: 900,
    letterSpacing: "-0.03em"
  },
  sectionMeta: {
    margin: 0,
    fontSize: "13px",
    color: "#cbd5e1"
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "16px"
  },
  vehicleCard: {
    display: "grid",
    gridTemplateRows: "auto auto auto auto 1fr auto",
    minHeight: "350px",
    padding: "16px",
    borderRadius: "18px",
    border: "1px solid rgba(212,175,55,0.18)",
    background: "linear-gradient(180deg, rgba(10,10,10,0.98), rgba(31,41,55,0.95))",
    boxShadow: "0 12px 30px rgba(15, 23, 42, 0.18)",
    gap: "10px"
  },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px"
  },
  vehicleArt: {
    height: "120px",
    borderRadius: "14px",
    position: "relative",
    overflow: "hidden",
    display: "grid",
    placeItems: "center",
    backgroundSize: "cover",
    backgroundPosition: "center center",
    backgroundRepeat: "no-repeat"
  },
  vehicleImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    position: "absolute",
    inset: 0
  },
  vehicleArtLetter: {
    fontSize: "34px",
    color: "#ffffff",
    fontWeight: 900,
    textShadow: "0 4px 14px rgba(0,0,0,0.3)"
  },
  vehicleBubble: {
    position: "absolute",
    inset: "auto auto -30px -16px",
    width: "140px",
    height: "140px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.16)",
    filter: "blur(4px)"
  },
  vehicleName: {
    margin: 0,
    fontSize: "16px",
    fontWeight: 800,
    lineHeight: 1.25,
    color: "#f8fafc"
  },
  vehicleLocation: {
    margin: "6px 0 0",
    fontSize: "13px",
    color: "#cbd5e1"
  },
  vehicleDescription: {
    margin: "2px 0 0",
    fontSize: "12px",
    color: "#cbd5e1",
    lineHeight: 1.5
  },
  specsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "8px"
  },
  specPill: {
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.04)",
    padding: "8px",
    fontSize: "12px",
    color: "#e5e7eb",
    textAlign: "center",
    fontWeight: 700
  },
  vehicleMeta: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
    fontSize: "13px",
    color: "#cbd5e1",
    marginTop: "auto"
  },
  vehicleMetaLeft: {
    minHeight: "1px"
  },
  vehicleActions: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    justifyContent: "flex-end"
  },
  vehiclePill: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "6px 10px",
    borderRadius: "999px",
    border: "1px solid rgba(212,175,55,0.22)",
    background: "rgba(212,175,55,0.12)",
    color: "#f8fafc",
    fontWeight: 700,
    fontSize: "12px"
  },
  vehicleButton: {
    width: "100%",
    padding: "11px 14px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #f97316, #fb923c)",
    color: "#ffffff",
    fontWeight: 800,
    cursor: "pointer"
  },
  reserveButton: {
    padding: "10px 12px",
    borderRadius: "12px",
    border: "1px solid rgba(249, 115, 22, 0.22)",
    background: "#fff7ed",
    color: "#9a3412",
    fontWeight: 800,
    cursor: "pointer"
  },
  bookNowButton: {
    padding: "10px 12px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(135deg, #d4af37, #b58c1d)",
    color: "#111111",
    fontWeight: 800,
    cursor: "pointer"
  },
  reservationCard: {
    padding: "22px",
    borderRadius: "26px",
    border: "1px solid rgba(212, 175, 55, 0.16)",
    background: "linear-gradient(180deg, rgba(17,24,39,0.98), rgba(31,41,55,0.95))",
    boxShadow: "0 18px 48px rgba(15, 23, 42, 0.18)",
    color: "#f8fafc",
    marginTop: "18px"
  },
  mapWrap: {
    borderRadius: "20px",
    overflow: "hidden",
    border: "1px solid rgba(249, 115, 22, 0.18)",
    minHeight: "250px"
  },
  bookingWrap: {
    marginTop: "14px"
  },
  emptyState: {
    margin: 0,
    padding: "12px 14px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(212,175,55,0.16)",
    color: "#e5e7eb",
    fontSize: "14px"
  }
};

function DashboardPage({ userEmail, userRole, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();
  const initialSection = pathToSection(typeof window !== "undefined" ? window.location.pathname : "/");
  const [query, setQuery] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [inventory, setInventory] = useState([]);
  const [bookingNote, setBookingNote] = useState("");
  const [activeSection, setActiveSection] = useState(initialSection);
  const [activeBooking, setActiveBooking] = useState(null);
  const [bookingModalVehicle, setBookingModalVehicle] = useState(null);
  const [bookingMode, setBookingMode] = useState("RESERVATION");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [categoryFilter] = useState({ SEDAN: true, LUXURY: true, SUV: true });
  const [maxDailyRate] = useState(10000);
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 1080 : false);
  const [pendingCount, setPendingCount] = useState(0);
  const [bookingRefreshTick, setBookingRefreshTick] = useState(0);
  const normalizedRole = userRole || "CUSTOMER";
  const sectionStorageKey = `jccr_activeSection_${normalizedRole}`;
  const canManageCalendar = normalizedRole === "CAR_OWNER" || normalizedRole === "ADMINISTRATOR";
  const canManageFleet = canManageCalendar;
  const canViewAdminDashboard = normalizedRole === "ADMINISTRATOR";
  const goToSection = (section) => {
    setActiveSection(section);
    navigate(sectionToPath(section), { replace: true });
  };

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1080);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    setActiveSection(pathToSection(location.pathname));
  }, [location.pathname]);

  useEffect(() => {
    const savedSection = localStorage.getItem(sectionStorageKey);
    if (!location.pathname || location.pathname === "/") {
      if (savedSection) {
        navigate(sectionToPath(savedSection), { replace: true });
        return;
      }
      navigate(sectionToPath(canViewAdminDashboard ? "admin" : canManageFleet ? "fleet" : "dashboard"), { replace: true });
    }
  }, [canManageFleet, canViewAdminDashboard, location.pathname, navigate, sectionStorageKey]);

  useEffect(() => {
    let isMounted = true;

    fetch("/api/rental/cars")
      .then((response) => response.json())
      .then((data) => {
        if (!isMounted) {
          return;
        }

        const cars = Array.isArray(data) ? data.map(normalizeVehicle) : [];
        setInventory(cars);
      })
      .catch(() => {
        if (isMounted) {
          setInventory([]);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // fetch pending bookings count for owners/admins so we can show a notification badge
  useEffect(() => {
    let mounted = true;
    let intervalId = null;

    async function fetchPending() {
      try {
        const resp = await fetch(`/api/rental/bookings?ownerEmail=${encodeURIComponent(userEmail || "")}&&pendingOnly=true`);
        const data = await resp.json();
        if (mounted) {
          setPendingCount(Array.isArray(data) ? data.length : 0);
        }
      } catch (e) {
        if (mounted) setPendingCount(0);
      }
    }

    if (canManageFleet && userEmail) {
      fetchPending();
      intervalId = setInterval(fetchPending, 20000);
    }

    return () => {
      mounted = false;
      if (intervalId) clearInterval(intervalId);
    };
  }, [canManageFleet, userEmail]);

  useEffect(() => {
    if (inventory.length === 0) {
      return;
    }

    setSelectedVehicle((current) => {
      if (current && inventory.some((vehicle) => vehicle.id === current.id)) {
        return current;
      }

      return inventory[0];
    });
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem(sectionStorageKey, activeSection);
    if (activeSection === "profile") {
      window.history.pushState({}, "", "/profile");
    } else if (window.location.pathname === "/profile") {
      window.history.pushState({}, "", "/");
    }
  }, [activeSection, sectionStorageKey]);

  const locationOptions = useMemo(() => {
    const allLocations = Array.from(new Set(inventory.map((vehicle) => vehicle.location).filter(Boolean)));
    return ["All Locations", ...allLocations];
  }, [inventory]);

  const visibleVehicles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const source = inventory;

    return source.filter((vehicle) => {
      const textMatch = !normalizedQuery || [vehicle.makeModel, vehicle.location, vehicle.status]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);

      const locationMatch = selectedLocation === "All Locations" || vehicle.location === selectedLocation;
      const categoryMatch = Boolean(categoryFilter[vehicle.category || "SEDAN"]);
      const rateMatch = Number(vehicle.pricePerDay || 0) <= Number(maxDailyRate);

      return textMatch && locationMatch && categoryMatch && rateMatch;
    });
  }, [categoryFilter, inventory, maxDailyRate, query, selectedLocation]);

  function MarketplaceView() {
    return (
      <div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 1fr) minmax(0, 1fr)", gap: 14, marginBottom: 14, alignItems: "stretch" }}>
          <div style={styles.marketplaceSearchbar}>
            <span aria-hidden="true" style={styles.marketplaceSearchIcon}>⌕</span>
            <input
              aria-label="Search marketplace vehicles"
              type="search"
              placeholder="Search vehicles or locations"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              style={styles.searchInput}
            />
            <button
              type="button"
              style={isMobile ? { ...styles.marketplaceSearchButton, height: isMobile && window.innerWidth < 420 ? "48px" : "40px", fontSize: isMobile && window.innerWidth < 420 ? "1.02rem" : "1rem" } : styles.marketplaceSearchButton}
              onClick={() => {}}
            >
              Search
            </button>
          </div>

          <div style={styles.marketplaceFeatureCard}>
            <div>
              <p style={styles.marketplaceFeatureTitle}>Featured today</p>
              <p style={styles.marketplaceFeatureText}>Live pickup visibility and fast reserve flow.</p>
            </div>
            <span style={styles.marketplaceFeatureBadge}>{visibleVehicles.length} live</span>
          </div>
        </div>
        <article style={styles.sectionCard}>
          <div style={styles.sectionHeader}>
            <div>
              <h2 style={styles.sectionTitle}>Marketplace</h2>
              <p style={styles.sectionMeta}>Browse available vehicles and request a reservation.</p>
            </div>
          </div>
          <div style={{ display: "grid", gap: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(5, minmax(0, 1fr))", gap: 12 }}>
              {visibleVehicles.map((v) => (
                <article key={v.id} style={styles.vehicleCard}>
                  <div style={styles.cardTop}>
                    <div style={{ flex: 1 }}>
                      <h3 style={styles.vehicleName}>{v.makeModel}</h3>
                      <div style={styles.vehicleLocation}>{v.location}</div>
                      {v.description ? <p style={styles.vehicleDescription}>{v.description}</p> : null}
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={styles.vehiclePill}>{`PHP ${v.pricePerDay}/day`}</div>
                    </div>
                  </div>
                  <div style={{ ...styles.vehicleArt, background: v.tone || "#222" }}>
                    {v.imageDataUrl ? (
                      <img src={v.imageDataUrl} alt={v.makeModel} style={styles.vehicleImage} />
                    ) : (
                      <div style={styles.vehicleArtLetter}>{v.makeModel?.slice(0,1)?.toUpperCase()}</div>
                    )}
                    <div style={styles.vehicleBubble} />
                  </div>
                  <div style={styles.specsRow}>
                    <div style={styles.specPill}>{v.vehicleType || v.category}</div>
                    <div style={styles.specPill}>{v.transmission}</div>
                    <div style={styles.specPill}>{`${v.seaters || 0} seats`}</div>
                  </div>
                  <div style={styles.vehicleMeta}>
                    <div style={styles.vehicleMetaLeft}></div>
                    <div style={styles.vehicleActions}>
                      {isOwnerRole ? (
                        <>
                          <button
                            style={styles.reserveButton}
                            onClick={(event) => {
                              event.stopPropagation();
                              goToSection("fleet");
                            }}
                          >
                            Edit
                          </button>
                          <button
                            style={styles.bookNowButton}
                            onClick={(event) => {
                              event.stopPropagation();
                              goToSection("fleet");
                            }}
                          >
                            Delete
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            style={styles.reserveButton}
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedVehicle(v);
                              setBookingMode("RESERVATION");
                              goToSection("booking");
                            }}
                          >
                            Reserve
                          </button>
                          <button
                            style={styles.bookNowButton}
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedVehicle(v);
                              setBookingMode("BOOK_NOW");
                              goToSection("booking");
                            }}
                          >
                            Book Now
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </article>
      </div>
    );
  }

  const handleBooked = (booking) => {
    setActiveBooking(booking || null);
    setBookingNote(
      booking?.status === "PENDING"
        ? "Reservation request submitted. An email confirmation has been sent and the booking is waiting for approval."
        : "Reservation request submitted. An email confirmation has been sent and the rental team will confirm the booking shortly."
    );
    setBookingRefreshTick((current) => current + 1);
  };

  const isOwnerRole = normalizedRole === "CAR_OWNER" || normalizedRole === "ADMINISTRATOR";
  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <Layout
          user={{ email: userEmail, role: normalizedRole }}
          onLogout={onLogout}
          selectedLocation={selectedLocation}
          locationOptions={locationOptions}
          onLocationChange={setSelectedLocation}
          pendingCount={pendingCount}
        >
          {activeSection === "dashboard" ? (
            normalizedRole === "CUSTOMER" ? (
              <MarketplaceView />
            ) : (
              <DashboardHub
                userEmail={userEmail}
                userRole={normalizedRole}
                query={query}
                setQuery={setQuery}
                selectedLocation={selectedLocation}
                setSelectedLocation={setSelectedLocation}
                locationOptions={locationOptions}
                visibleVehicles={visibleVehicles}
                selectedVehicle={selectedVehicle}
                onSelectVehicle={(vehicle) => {
                  setSelectedVehicle(vehicle);
                  setBookingNote("");
                }}
                onOpenBooking={() => goToSection("booking")}
                onOpenProfile={() => goToSection("profile")}
                onOpenRoutes={() => goToSection("live-pickups")}
                onSignOut={onLogout}
                onOpenSupport={() => goToSection("support")}
                onOpenDestinations={() => goToSection("dashboard")}
                onOpenFleet={() => goToSection("fleet")}
                canManageFleet={canManageFleet}
                activeBooking={activeBooking}
              />
            )
          ) : null}

          {activeSection === "booking" ? (
            <BookingPage
              userEmail={userEmail}
              userRole={normalizedRole}
              selectedVehicle={selectedVehicle}
              bookingNote={bookingNote}
              bookingMode={bookingMode}
              activeBooking={activeBooking}
              onSelectVehicle={(vehicle) => {
                setSelectedVehicle(vehicle);
                setBookingNote("");
              }}
              onBooked={handleBooked}
            />
          ) : null}

          {activeSection === "destinations" ? <DestinationsPage userRole={normalizedRole} activeBooking={activeBooking} /> : null}

          {activeSection === "fleet" ? <FleetManagementPage userEmail={userEmail} userRole={normalizedRole} refreshTick={bookingRefreshTick} /> : null}

          {activeSection === "calendar" ? <CalendarPage userEmail={userEmail} userRole={normalizedRole} refreshTick={bookingRefreshTick} /> : null}

          {activeSection === "live-pickups" ? <LivePickupsPage userEmail={userEmail} userRole={normalizedRole} refreshTick={bookingRefreshTick} /> : null}

          {activeSection === "admin" ? <AdminDashboard requesterEmail={userEmail} /> : null}

          {activeSection === "profile" ? <ProfilePage userEmail={userEmail} userRole={normalizedRole} /> : null}

          {activeSection === "support" ? (
            <article style={styles.sectionCard}>
              <div style={styles.sectionHeader}>
                <div>
                  <h2 style={styles.sectionTitle}>Support</h2>
                  <p style={styles.sectionMeta}>Need help with a booking or destination?</p>
                </div>
              </div>
              <p style={styles.emptyState}>
                Contact the rental team for booking changes, pickup updates, or calendar requests.
              </p>
            </article>
          ) : null}
        </Layout>

        {bookingModalVehicle ? (
          <BookingModal
            car={bookingModalVehicle}
            renterEmail={userEmail}
            onClose={() => setBookingModalVehicle(null)}
            onConfirm={async ({ dates }) => {
              const payload = {
                carId: bookingModalVehicle.carId || bookingModalVehicle.id,
                renterEmail: userEmail,
                startDate: dates.start,
                endDate: dates.end
              };

              const response = await api.post("/api/rental/bookings", payload);
              handleBooked(response.data);
              setBookingModalVehicle(null);
              setActiveSection("booking");
            }}
          />
        ) : null}
      </div>
    </div>
  );
}

export default DashboardPage;
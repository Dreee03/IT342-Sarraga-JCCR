import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import MapView from "../MapView";

const TouristMap = React.lazy(() => import("../components/TouristMap"));

const destinationCatalog = [
  { name: "Bonifacio Global City", category: "Metro", description: "Premium business district pickup point with easy access to major routes.", latitude: 14.5512, longitude: 121.0479 },
  { name: "Makati CBD", category: "Metro", description: "Best for central city pickups, hotel transfers, and corporate bookings.", latitude: 14.5547, longitude: 121.0244 },
  { name: "Alabang Town Center", category: "Metro", description: "Ideal for south metro reservations and weekend rental departures.", latitude: 14.4243, longitude: 121.0347 },
  { name: "Mactan-Cebu Intl. Airport", category: "Airport", description: "Primary arrival hub and gateway to Mactan Island resorts.", latitude: 10.3117, longitude: 123.9794 },
  { name: "Cebu City - Magellan's Cross", category: "Heritage", description: "Historic landmark in downtown Cebu; great for heritage and city pickups.", latitude: 10.292, longitude: 123.901 },
  { name: "Basilica del Santo Nino", category: "Heritage", description: "Pilgrimage site next to Magellan's Cross for cultural tour pickups.", latitude: 10.2919, longitude: 123.9018 },
  { name: "Fort San Pedro", category: "Heritage", description: "Small historic fort in the port area for old-town pickup routes.", latitude: 10.2899, longitude: 123.9003 },
  { name: "Casa Gorordo Museum", category: "Heritage", description: "Heritage house museum in Parian district for curated city itineraries.", latitude: 10.2957, longitude: 123.8996 },
  { name: "Taoist Temple (Cebu)", category: "Cultural", description: "Scenic cultural site with panoramic city views.", latitude: 10.309, longitude: 123.9059 },
  { name: "Sirao Flower Garden (Busay)", category: "Viewpoint", description: "Popular floral garden and mountain viewpoint above Cebu City.", latitude: 10.3172, longitude: 123.8916 },
  { name: "Temple of Leah", category: "Viewpoint", description: "Hilltop landmark and scenic overlook for premium photo stops.", latitude: 10.318, longitude: 123.9136 },
  { name: "Tops Lookout (Busay)", category: "Viewpoint", description: "Wide skyline lookout with day and night city views.", latitude: 10.3183, longitude: 123.9008 },
  { name: "Olango Island Wildlife Sanctuary", category: "Island", description: "Important bird sanctuary and coastal day-trip point.", latitude: 10.246, longitude: 123.994 },
  { name: "Bantayan Island (Santa Fe)", category: "Island", description: "White-sand island getaway reached via northern ferry routes.", latitude: 11.2361, longitude: 123.7556 },
  { name: "Malapascua Island", category: "Island", description: "Remote island gateway for diving and premium weekend travel.", latitude: 11.3396, longitude: 124.0354 },
  { name: "Mactan Island (Resorts)", category: "Island", description: "Beach and resort gateway with coastal pickup coverage.", latitude: 10.3123, longitude: 123.9499 },
  { name: "Kawasan Falls (Badian)", category: "Adventure", description: "Iconic waterfall and canyoneering region in south Cebu.", latitude: 9.9556, longitude: 123.405 },
  { name: "Oslob (Whale Sharks)", category: "Adventure", description: "Southern excursion route with early morning booking demand.", latitude: 9.3065, longitude: 123.4747 },
  { name: "Moalboal / Pescador Island", category: "Diving", description: "Sardine run and diving hotspot with guided pickup options.", latitude: 9.994, longitude: 123.5067 },
  { name: "Bantayan / Malapascua Gateway", category: "Diving", description: "Northern jump-off area for advanced dive trips.", latitude: 11.288, longitude: 123.871 }
];

function getDestinationRegion(destination) {
  const name = destination.name.toLowerCase();
  const category = destination.category.toLowerCase();

  if (category === "metro") return "Metro Manila";
  if (category === "airport" || name.includes("mactan")) return "Mactan & Coast";
  if (name.includes("cebu city") || name.includes("basilica") || name.includes("fort san pedro") || name.includes("casa gorordo") || name.includes("taoist temple")) return "Cebu City";
  if (name.includes("sirao") || name.includes("temple of leah") || name.includes("tops lookout")) return "Busay Highlands";
  if (name.includes("olango") || name.includes("bantayan") || name.includes("malapascua")) return "North Cebu Islands";
  if (name.includes("kawasan") || name.includes("oslob") || name.includes("moalboal")) return "South Cebu";

  return "Cebu City";
}

const destinations = destinationCatalog.map((destination) => ({
  ...destination,
  region: getDestinationRegion(destination)
}));

function getIslandGroup(destination) {
  const lat = Number(destination.latitude);
  if (Number.isFinite(lat)) {
    if (lat >= 12.0) return "Luzon";
    if (lat >= 9.0) return "Visayas";
    return "Mindanao";
  }

  const text = `${destination.name} ${destination.description} ${destination.region}`.toLowerCase();
  if (text.includes("manila") || text.includes("makati") || text.includes("alabang") || text.includes("bgc")) return "Luzon";
  if (text.includes("cebu") || text.includes("mactan") || text.includes("bantayan") || text.includes("malapascua")) return "Visayas";
  return "Mindanao";
}

const styles = {
  shell: { display: "grid", gap: "1rem" },
  header: { display: "grid", gap: "0.5rem" },
  title: { margin: 0, fontSize: "clamp(1.7rem, 2.6vw, 2.45rem)", letterSpacing: "-0.04em", color: "#f8fafc" },
  copy: { margin: 0, color: "#cbd5e1", maxWidth: "64ch", lineHeight: 1.7 },
  workspace: {
    borderRadius: "24px",
    border: "1px solid rgba(212, 175, 55, 0.18)",
    background: "linear-gradient(180deg, rgba(14,14,14,0.94), rgba(7,7,7,0.9))",
    boxShadow: "0 26px 70px rgba(0, 0, 0, 0.44)",
    padding: "1.25rem",
    display: "grid",
    gap: "1rem"
  },
  workspaceToolbar: {
    borderRadius: "14px",
    border: "1px solid rgba(212,175,55,0.16)",
    background: "rgba(255,255,255,0.03)",
    padding: "0.625rem 0.75rem",
    display: "flex",
    gap: "10px",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap"
  },
  /* collapse toggles removed */
  /* resizer removed - workspace is fixed width */
  toolbarTitle: { margin: 0, color: "#f8fafc", fontWeight: 700, fontSize: "13px", letterSpacing: "0.06em", textTransform: "uppercase" },
  toolbarPill: {
    padding: "7px 12px",
    borderRadius: "999px",
    background: "rgba(212,175,55,0.13)",
    border: "1px solid rgba(212,175,55,0.2)",
    color: "#f8fafc",
    fontSize: "12px",
    fontWeight: 700
  },
  layout: {
    display: "grid",
    gridTemplateColumns: "clamp(18rem, 24vw, 24rem) minmax(0, 1fr) clamp(16rem, 20vw, 20rem)",
    gap: "1.25rem"
  },
  pane: {
    borderRadius: "16px",
    border: "1px solid rgba(212,175,55,0.13)",
    background: "linear-gradient(180deg, rgba(255,255,255,0.035), rgba(255,255,255,0.02))",
    minWidth: 0
  },
  controlsPane: { padding: "0.875rem", display: "grid", gap: "0.75rem", alignContent: "start" },
  listSearch: {
    width: "100%",
    padding: "0.625rem 0.75rem",
    borderRadius: "0.625rem",
    border: "1px solid rgba(212,175,55,0.2)",
    background: "rgba(0,0,0,0.26)",
    color: "#f8fafc",
    outline: "none"
  },
  mapPane: { padding: "1rem", display: "grid", gap: "0.875rem", minWidth: 0 },
  routesPane: { padding: "1rem", display: "grid", gap: "0.875rem", minWidth: 0 },
  mapHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap" },
  mapTitle: { margin: 0, color: "#f8fafc", fontSize: "0.9375rem", fontWeight: 800 },
  mapSub: { margin: 0, color: "#9ca3af", fontSize: "0.75rem" },
  searchForm: { display: "grid", gap: "0.5rem" },
  searchWrap: { position: "relative" },
  navPanel: { padding: "0.75rem", borderRadius: "0.75rem", border: "1px solid rgba(212,175,55,0.16)", background: "rgba(212,175,55,0.06)", display: "grid", gap: "0.625rem" },
  navOverlay: { padding: "0.75rem", borderRadius: "0.625rem", border: "1px solid rgba(212,175,55,0.2)", background: "rgba(212,175,55,0.08)", color: "#f8fafc" },
  routesHeading: { margin: 0, color: "#f8fafc", fontSize: "0.9375rem", fontWeight: 800 },
  routesSubheading: { margin: 0, color: "#9ca3af", fontSize: "0.75rem", lineHeight: 1.5 },
  drivePill: {
    border: "1px solid rgba(212,175,55,0.18)",
    borderRadius: "999px",
    padding: "0.45rem 0.8rem",
    background: "rgba(255,255,255,0.04)",
    color: "#f8fafc",
    fontSize: "0.75rem",
    fontWeight: 800,
    letterSpacing: "0.04em",
    cursor: "pointer"
  },
  filterInline: { display: "grid", gap: "0.5rem" },
  filterHeading: { margin: 0, color: "#f8fafc", fontSize: "0.8125rem", fontWeight: 800 },
  filterLabel: { margin: 0, color: "#9ca3af", fontSize: "0.75rem" },
  filterSelect: {
    width: "100%",
    padding: "0.625rem 0.75rem",
    borderRadius: "0.625rem",
    border: "1px solid rgba(212,175,55,0.2)",
    background: "rgba(0,0,0,0.26)",
    color: "#f8fafc",
    outline: "none"
  },
  mapControls: {
    display: "grid",
    gap: "0.75rem",
    gridTemplateColumns: "1fr"
  },
  searchActions: { display: "flex", gap: "0.5rem", alignItems: "center" },
  searchButton: {
    padding: "0.625rem 0.875rem",
    borderRadius: "0.625rem",
    border: "1px solid rgba(212,175,55,0.22)",
    background: "rgba(212,175,55,0.14)",
    color: "#f8fafc",
    fontWeight: 700,
    cursor: "pointer"
  },
  clearButton: {
    padding: "0.625rem 0.875rem",
    borderRadius: "0.625rem",
    border: "1px solid rgba(239,68,68,0.35)",
    background: "rgba(239,68,68,0.16)",
    color: "#f8fafc",
    fontWeight: 700,
    cursor: "pointer"
  },
  mapTypeRow: { display: "flex", gap: "0.5rem" },
  mapTypeButton: {
    flex: 1,
    padding: "0.5rem 0.625rem",
    borderRadius: "0.625rem",
    border: "1px solid rgba(212,175,55,0.22)",
    background: "rgba(255,255,255,0.03)",
    color: "#f8fafc",
    fontWeight: 700,
    cursor: "pointer"
  },
  routeSummaryCard: {
    padding: "0.875rem",
    borderRadius: "0.75rem",
    border: "1px solid rgba(212,175,55,0.16)",
    background: "rgba(255,255,255,0.02)",
    display: "grid",
    gap: "0.375rem"
  },
  routeValue: { margin: 0, color: "#d4af37", fontSize: "1.25rem", fontWeight: 900 },
  routeMeta: { margin: 0, color: "#cbd5e1", fontSize: "0.75rem" },
  searchHint: { margin: 0, color: "#9ca3af", fontSize: "0.75rem", lineHeight: 1.5 },
  suggestionList: {
    position: "absolute",
    top: "calc(100% + 0.375rem)",
    left: 0,
    right: 0,
    zIndex: 40,
    borderRadius: "0.625rem",
    border: "1px solid rgba(212,175,55,0.2)",
    background: "rgba(10,10,10,0.96)",
    boxShadow: "0 16px 32px rgba(0,0,0,0.35)",
    maxHeight: "16rem",
    overflowY: "auto",
    display: "grid"
  },
  suggestionItem: {
    border: "none",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    background: "transparent",
    color: "#f8fafc",
    textAlign: "left",
    padding: "0.625rem 0.75rem",
    cursor: "pointer",
    display: "grid",
    gap: "0.1875rem"
  },
  suggestionName: { margin: 0, fontSize: "0.8125rem", fontWeight: 700, color: "#f8fafc" },
  suggestionSub: { margin: 0, fontSize: "0.75rem", color: "#9ca3af", lineHeight: 1.35 },
  suggestionNote: { margin: 0, padding: "0.625rem 0.75rem", color: "#d4af37", fontSize: "0.75rem", fontWeight: 700 },
  hudContainer: { padding: "1rem 1.125rem", borderRadius: "1rem", background: "linear-gradient(135deg, rgba(212,175,55,0.12), rgba(212,175,55,0.06))", border: "1px solid rgba(212,175,55,0.24)", color: "#f8fafc", display: "grid", gap: "0.75rem" },
  hudHeader: { fontSize: "0.8125rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#d4af37" },
  hudRow: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" },
  hudLabel: { fontSize: "0.6875rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "#a8a89c" },
  hudValue: { fontSize: "1.5rem", fontWeight: 900, color: "#d4af37", tabularNums: true },
  hudSecondary: { fontSize: "0.75rem", fontWeight: 600, color: "#cbd5e1" },
  hudButton: { padding: "0.625rem 1rem", borderRadius: "0.75rem", background: "linear-gradient(135deg, #d4af37, #b58c1d)", border: "none", color: "#111111", fontWeight: 800, cursor: "pointer", transition: "all 0.3s ease" },
  coordinateLine: { margin: 0, color: "#cbd5e1", fontSize: "0.8125rem", lineHeight: 1.5 },
  cardStatus: { marginTop: "0.625rem", padding: "0.5rem 0.625rem", borderRadius: "999px", display: "inline-flex", background: "rgba(212,175,55,0.12)", border: "1px solid rgba(212,175,55,0.18)", color: "#f8fafc", fontSize: "0.75rem", fontWeight: 700 },
  notificationContainer: { position: "fixed", top: "1.375rem", right: "1.375rem", display: "flex", flexDirection: "column", gap: "0.625rem", zIndex: 50, maxWidth: "25rem" },
  notification: { padding: "0.875rem 1rem", borderRadius: "0.875rem", border: "1px solid rgba(212,175,55,0.2)", background: "linear-gradient(135deg, rgba(212,175,55,0.12), rgba(212,175,55,0.08))", color: "#f8fafc", fontSize: "0.875rem", fontWeight: 600, boxShadow: "0 12px 32px rgba(0,0,0,0.4)", animation: "slideIn 0.3s ease-out" },
  notificationSuccess: { background: "linear-gradient(135deg, rgba(34,197,94,0.12), rgba(34,197,94,0.08))", borderColor: "rgba(34,197,94,0.3)" },
  notificationWarning: { background: "linear-gradient(135deg, rgba(251,146,60,0.12), rgba(251,146,60,0.08))", borderColor: "rgba(251,146,60,0.3)" }
};

function formatNumber(value, fractionDigits = 1) {
  return Number.isFinite(value) ? value.toFixed(fractionDigits) : "--";
}

const islandGroups = ["All Philippines", "Luzon", "Visayas", "Mindanao"];

const islandScope = {
  Luzon: { viewbox: "116.0,19.5,123.5,13.0", areaHint: "Luzon" },
  Visayas: { viewbox: "117.8,13.2,126.8,9.0", areaHint: "Visayas" },
  Mindanao: { viewbox: "122.0,9.3,127.4,4.4", areaHint: "Mindanao" }
};

function matchesIsland(destination, island) {
  if (island === "All Philippines") return true;
  return getIslandGroup(destination) === island;
}

function getDistanceKm(from, to) {
  if (!from || !to) return null;

  const lat1 = Number(from.latitude);
  const lon1 = Number(from.longitude);
  const lat2 = Number(to.latitude);
  const lon2 = Number(to.longitude);

  if (![lat1, lon1, lat2, lon2].every(Number.isFinite)) return null;

  const toRad = (deg) => (deg * Math.PI) / 180;
  const earthKm = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthKm * c;
}

function scoreMatch(destination, query, biasPosition) {
  const normalizedQuery = query.trim().toLowerCase();
  const haystack = [destination.name, destination.category, destination.description, destination.region].join(" ").toLowerCase();
  let score = 0;

  if (!normalizedQuery) return score;
  if (destination.name.toLowerCase() === normalizedQuery) score += 100;
  if (destination.name.toLowerCase().startsWith(normalizedQuery)) score += 80;
  if (haystack.includes(normalizedQuery)) score += 50;
  if (destination.category.toLowerCase().includes(normalizedQuery)) score += 20;
  if (destination.region.toLowerCase().includes(normalizedQuery)) score += 15;

  const proximity = getDistanceKm(biasPosition, destination);
  if (proximity !== null) {
    score += Math.max(0, 35 - Math.min(proximity, 35));
  }

  return score;
}

function DestinationsPage({ userRole = "CUSTOMER", activeBooking = null }) {
  const normalizedRole = String(userRole || "CUSTOMER").toUpperCase();
  const isCustomer = normalizedRole === "CUSTOMER";
  const isStaff = normalizedRole === "CAR_OWNER" || normalizedRole === "ADMINISTRATOR";
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All Philippines");
  const [remoteResults, setRemoteResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [resultOverflow, setResultOverflow] = useState(false);
  const [searchBiasPosition, setSearchBiasPosition] = useState(null);
  const [mapType, setMapType] = useState("satellite");
  const [isNavigating, setIsNavigating] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [viewportWidth, setViewportWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1280);
  const [routeInfo, setRouteInfo] = useState({ distanceKm: null, durationMin: null, userPosition: null, routeGeo: null });
  const notifiedRef = useRef({ near500: false, near100: false });

  const canNavigate = isCustomer && Boolean(activeBooking);
  const canTrackLocation = isCustomer ? canNavigate : true;
  const isStackedLayout = viewportWidth < 1180;
  const isMobile = viewportWidth < 900;

  const filteredDestinations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return destinations.filter((destination) => {
      const regionMatch = matchesIsland(destination, selectedRegion);
      const searchableText = [destination.name, destination.category, destination.description, destination.region].join(" ").toLowerCase();
      const queryMatch = !query || searchableText.includes(query);
      return regionMatch && queryMatch;
    });
  }, [searchQuery, selectedRegion]);

  useEffect(() => {
    const query = searchQuery.trim();
    if (query.length < 2) {
      setRemoteResults([]);
      setSearchLoading(false);
      return;
    }

    let active = true;
    setSearchLoading(true);

    const timeoutId = setTimeout(async () => {
      try {
        const scope = islandScope[selectedRegion] || null;
        const scopedQuery = scope ? `${query}, ${scope.areaHint}, Philippines` : `${query}, Philippines`;
        const params = new URLSearchParams({
          format: "jsonv2",
          limit: "7",
          q: scopedQuery,
          countrycodes: "ph"
        });
        if (searchBiasPosition) {
          const biasWindow = 0.8;
          params.set("viewbox", `${searchBiasPosition.longitude - biasWindow},${searchBiasPosition.latitude + biasWindow},${searchBiasPosition.longitude + biasWindow},${searchBiasPosition.latitude - biasWindow}`);
          params.set("bounded", "1");
        } else if (scope) {
          params.set("viewbox", scope.viewbox);
          params.set("bounded", "1");
        }

        const url = `https://nominatim.openstreetmap.org/search?${params.toString()}`;
        const response = await fetch(url, { headers: { Accept: "application/json" } });
        const payload = await response.json();
        if (!active) return;

        const limit = 7;
        setResultOverflow(Array.isArray(payload) && payload.length >= limit);

        const mapped = Array.isArray(payload)
          ? payload.map((item) => ({
            key: `remote-${item.place_id}`,
            name: (item.display_name || "Search Result").split(",")[0],
            subtitle: item.display_name || "",
            destination: {
              name: (item.display_name || "Search Result").split(",")[0],
              category: "Search",
              description: item.display_name || "",
              latitude: Number(item.lat),
              longitude: Number(item.lon),
              region: selectedRegion === "All Philippines" ? "Search Result" : selectedRegion
            }
          }))
          : [];

        mapped.sort((a, b) => {
          const aScore = scoreMatch(a.destination, query, searchBiasPosition);
          const bScore = scoreMatch(b.destination, query, searchBiasPosition);
          return bScore - aScore;
        });

        setRemoteResults(mapped);
      } catch {
        if (active) setRemoteResults([]);
        if (active) setResultOverflow(false);
      } finally {
        if (active) setSearchLoading(false);
      }
    }, 250);

    return () => {
      active = false;
      clearTimeout(timeoutId);
    };
  }, [searchQuery, selectedRegion, searchBiasPosition]);

  useEffect(() => {
    if (!navigator.geolocation) return undefined;

    let active = true;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (!active) return;
        setSearchBiasPosition({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      },
      () => {
        if (active) setSearchBiasPosition(null);
      },
      { enableHighAccuracy: true, maximumAge: 600000, timeout: 6000 }
    );

    return () => {
      active = false;
    };
  }, []);

  const searchResults = useMemo(() => {
    const local = filteredDestinations
      .slice()
      .sort((left, right) => {
        const leftScore = scoreMatch(left, searchQuery, searchBiasPosition);
        const rightScore = scoreMatch(right, searchQuery, searchBiasPosition);
        if (rightScore !== leftScore) return rightScore - leftScore;

        const leftDistance = getDistanceKm(searchBiasPosition, left);
        const rightDistance = getDistanceKm(searchBiasPosition, right);
        if (leftDistance !== null && rightDistance !== null && leftDistance !== rightDistance) return leftDistance - rightDistance;

        return left.name.localeCompare(right.name);
      })
      .slice(0, 8)
      .map((destination) => ({
      key: `local-${destination.name}`,
      name: destination.name,
      subtitle: `${destination.category} · ${destination.region}`,
      destination
    }));

    const remoteOnly = remoteResults.filter((item) => !local.some((localItem) => localItem.name.toLowerCase() === item.name.toLowerCase()));
    const combined = [...local, ...remoteOnly].slice(0, 10);
    return combined;
  }, [filteredDestinations, remoteResults, searchBiasPosition, searchQuery]);

  const gridTemplateColumns = useMemo(() => {
    if (isStackedLayout) return "1fr";
    return styles.layout.gridTemplateColumns;
  }, [isStackedLayout]);

  /* resizer behavior removed - workspace has fixed max width */

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    notifiedRef.current = { near500: false, near100: false };
  }, [selectedDestination?.name, isNavigating]);

  const distanceKm = routeInfo.distanceKm;
  const estimatedMinutes = routeInfo.durationMin;
  const currentPosition = routeInfo.userPosition;
  const distanceMeters = distanceKm !== null ? distanceKm * 1000 : null;

  useEffect(() => {
    if (!distanceMeters || !isNavigating) return;

    const addNotification = (message, type = "info") => {
      const id = Date.now();
      setNotifications((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
      }, 4000);
    };

    if (distanceMeters < 100 && !notifiedRef.current.near100) {
      notifiedRef.current.near100 = true;
      addNotification("Destination reached: you are less than 100m away.", "success");
    } else if (distanceMeters < 500 && !notifiedRef.current.near500) {
      addNotification("Approaching destination: within 500m.", "warning");
    }
  }, [distanceMeters, isNavigating]);

  const mapPoint = useMemo(() => {
    if (currentPosition) {
      return currentPosition;
    }
    return selectedDestination;
  }, [currentPosition, selectedDestination]);

  const suggestedDestinations = useMemo(() => {
    if (searchQuery.trim().length < 2) return [];
    return searchResults
      .map((result) => result.destination)
      .filter((destination) => Number.isFinite(Number(destination.latitude)) && Number.isFinite(Number(destination.longitude)));
  }, [searchQuery, searchResults]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    if (searchResults.length > 0) {
      setSelectedDestination(searchResults[0].destination);
      setShowSuggestions(false);
    }
  };

  const selectDestination = (destination) => {
    if (!destination) return;
    setSelectedDestination(destination);
  };

  const handleClear = () => {
    setSearchQuery("");
    setShowSuggestions(false);
    setResultOverflow(false);
    setSelectedDestination(null);
  };

  const handleSuggestionSelect = (result) => {
    selectDestination(result.destination);
    setSearchQuery(result.name);
    setShowSuggestions(false);
  };

  return (
    <>
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(400px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>

      <section style={styles.shell}>
        {notifications.length > 0 ? (
          <div style={{ ...styles.notificationContainer, top: isMobile ? "12px" : "22px", right: isMobile ? "12px" : "22px", maxWidth: isMobile ? "calc(100% - 24px)" : "400px" }}>
            {notifications.map((notification) => (
              <div
                key={notification.id}
                style={{
                  ...styles.notification,
                  ...(notification.type === "success" ? styles.notificationSuccess : notification.type === "warning" ? styles.notificationWarning : {})
                }}
              >
                {notification.message}
              </div>
            ))}
          </div>
        ) : null}

        <header style={styles.header}>
          <h1 style={styles.title}>{isCustomer ? "Destinations" : "Fleet Locator"}</h1>
          <p style={styles.copy}>
            {isCustomer
              ? (canNavigate
                ? "Start navigation to track your live position against the active pickup point."
                : "Review premium pickup destinations and map them to your trip preferences.")
              : "Use satellite view to locate a vehicle or set a drop-off point for the fleet."}
          </p>
        </header>

          <div style={{ ...styles.workspace, width: "100%", maxWidth: "min(118rem, calc(100vw - 2rem))", margin: "0 auto" }}>
          <div style={styles.workspaceToolbar}>
            <p style={styles.toolbarTitle}>Travel Planner View</p>
            <div />
          </div>

          <div style={{ ...styles.layout, gridTemplateColumns: gridTemplateColumns }}>
            <aside style={{ ...styles.pane, ...styles.controlsPane }}>
              <form onSubmit={handleSearchSubmit} style={styles.searchForm}>
                <div style={styles.searchWrap}>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => {
                      setSearchQuery(event.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 120)}
                    placeholder={isCustomer ? "Search city, region, landmark, or keyword" : "Search drop-off point or vehicle location"}
                    style={styles.listSearch}
                  />

                  {showSuggestions && searchQuery.trim().length >= 2 ? (
                    <div style={styles.suggestionList}>
                      {searchResults.map((result, index) => (
                        <button
                          key={result.key}
                          type="button"
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => handleSuggestionSelect(result)}
                          style={{
                            ...styles.suggestionItem,
                            ...(index === searchResults.length - 1 && !resultOverflow ? { borderBottom: "none" } : {})
                          }}
                        >
                          <p style={styles.suggestionName}>{result.name}</p>
                          <p style={styles.suggestionSub}>{result.subtitle}</p>
                        </button>
                      ))}
                      {searchLoading ? <p style={styles.suggestionNote}>Searching...</p> : null}
                      {resultOverflow ? <p style={styles.suggestionNote}>Too many matches in {selectedRegion}. Refine your search for more precise suggestions.</p> : null}
                      {!searchLoading && searchResults.length === 0 ? <p style={styles.suggestionNote}>No matches in {selectedRegion}. Try another keyword.</p> : null}
                    </div>
                  ) : null}
                </div>
                <div style={styles.searchActions}>
                  <button type="submit" style={styles.searchButton}>{isCustomer ? "Search" : "Locate"}</button>
                  <button type="button" onClick={handleClear} style={styles.clearButton}>Clear</button>
                  <p style={styles.searchHint}>{isCustomer ? "Press Enter to pin first match." : "Press Enter to locate the nearest match."}</p>
                </div>
              </form>

              <div style={styles.filterInline}>
                <p style={styles.filterLabel}>Location Filter</p>
                <select value={selectedRegion} onChange={(event) => setSelectedRegion(event.target.value)} style={styles.filterSelect}>
                  {islandGroups.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              </div>

              <div style={styles.filterInline}>
                <p style={styles.filterLabel}>{isCustomer ? "Map Type" : "Satellite Locator"}</p>
                <div style={styles.mapTypeRow}>
                  <button
                    type="button"
                    onClick={() => setMapType("street")}
                    style={{
                      ...styles.mapTypeButton,
                      ...(mapType === "street" ? { background: "rgba(212,175,55,0.16)", border: "1px solid rgba(212,175,55,0.36)" } : {})
                    }}
                  >
                    Street
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapType("satellite")}
                    style={{
                      ...styles.mapTypeButton,
                      ...(mapType === "satellite" ? { background: "rgba(212,175,55,0.16)", border: "1px solid rgba(212,175,55,0.36)" } : {})
                    }}
                  >
                    Satellite
                  </button>
                </div>
              </div>

              {searchLoading ? <p style={styles.searchHint}>Searching locations...</p> : null}
              {searchQuery.trim().length >= 2 && !searchLoading && searchResults.length === 0 ? <p style={styles.searchHint}>No matches found.</p> : null}
            </aside>

            <article style={{ ...styles.pane, ...styles.mapPane }}>
              <div style={styles.mapHeader}>
                <div>
                  <p style={styles.mapTitle}>{selectedDestination?.name || "No place selected"}</p>
                  <p style={styles.mapSub}>Map preview and live navigation overlay</p>
                </div>
              </div>

              <div style={{ height: isMobile ? "68vh" : "78vh", minHeight: isMobile ? "25rem" : "40rem", borderRadius: 12, overflow: "hidden" }}>
                <Suspense fallback={<MapView points={selectedDestination ? [selectedDestination] : destinations.slice(0, 1)} title="Pickup Area Preview" description="Loading map..." emphasisPoint={mapPoint} />}>
                  <TouristMap
                    destinations={suggestedDestinations}
                    selectedDestination={selectedDestination}
                    onSelect={selectDestination}
                    trackUser={canTrackLocation}
                    mapType={mapType}
                    roleMode={isCustomer ? "customer" : "staff"}
                    onRouteUpdate={setRouteInfo}
                  />
                </Suspense>
              </div>
            </article>

            <aside style={{ ...styles.pane, ...styles.routesPane }}>
              <h3 style={styles.routesHeading}>My Routes</h3>
              <p style={styles.routesSubheading}>Your destination summary stays vertical beside the map for quicker scanning.</p>

              <div style={styles.routeSummaryCard}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <h3 style={styles.filterHeading}>{isCustomer ? "Route Summary" : "Locate / Drop-Off"}</h3>
                  {(canNavigate || isStaff) ? (
                    <button
                      type="button"
                      onClick={() => setIsNavigating((value) => !value)}
                      style={{
                        ...styles.drivePill,
                        ...(isNavigating ? { background: "rgba(239,68,68,0.14)", border: "1px solid rgba(239,68,68,0.28)" } : {})
                      }}
                    >
                      {isNavigating ? "Stop" : (isCustomer ? "Drive" : "Locate")}
                    </button>
                  ) : null}
                </div>
                <p style={styles.filterLabel}>{isCustomer ? "Destination" : "Target Point"}</p>
                <p style={styles.routeMeta}>{selectedDestination?.name || "None selected"}</p>
                <p style={styles.filterLabel}>{isCustomer ? "Estimated Travel Time" : "Distance to target"}</p>
                <p style={styles.routeValue}>{selectedDestination ? (Number.isFinite(estimatedMinutes) ? `${estimatedMinutes} min` : "Calculating...") : "--"}</p>
                <p style={styles.routeMeta}>{selectedDestination ? (distanceKm !== null ? `${formatNumber(distanceKm, 1)} km away` : (isCustomer ? "Select start navigation to compute live distance" : "Enable location to compute distance")) : (isCustomer ? "Select a place to view route details" : "Select a target point to locate the vehicle")}</p>
                <p style={styles.routeMeta}>{filteredDestinations.length} local matches in {selectedRegion}.</p>
              </div>

              {(canNavigate || isStaff) ? (
                <div style={styles.navPanel}>
                  {isNavigating && currentPosition && selectedDestination ? (
                    <div style={styles.hudContainer}>
                      <div style={styles.hudHeader}>{isCustomer ? "Driving Mode Active" : "Fleet Locate Active"}</div>
                      <div style={styles.hudRow}>
                        <div>
                          <div style={styles.hudLabel}>{isCustomer ? `Distance to ${selectedDestination?.name || "Selected place"}` : `Distance to ${selectedDestination?.name || "Target point"}`}</div>
                          <div style={styles.hudValue}>{distanceKm !== null ? `${formatNumber(distanceKm, 1)} km` : "--"}</div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={styles.hudLabel}>{isCustomer ? "Estimated Time" : "Locate Time"}</div>
                          <div style={styles.hudSecondary}>{estimatedMinutes !== null ? `${estimatedMinutes} min` : "--"}</div>
                        </div>
                      </div>
                      <div style={{ borderTop: "1px solid rgba(212,175,55,0.12)", paddingTop: "10px" }}>
                        <div style={styles.hudLabel}>{isCustomer ? "Destination Coordinates" : "Target Coordinates"}</div>
                        <div style={styles.hudSecondary}>{formatNumber(selectedDestination?.latitude, 4)}, {formatNumber(selectedDestination?.longitude, 4)}</div>
                      </div>
                    </div>
                  ) : (
                    <div style={styles.navOverlay}>
                      <strong>{isCustomer ? "Navigation Ready" : "Satellite Locate Ready"}</strong>
                      <p style={{ ...styles.coordinateLine, marginTop: 8 }}>{isCustomer ? "Pick a place and tap Drive to enable live geolocation and routing updates." : "Pick a point and tap Locate to track the vehicle or set a drop-off target."}</p>
                    </div>
                  )}
                </div>
              ) : null}
            </aside>


          </div>
        </div>
      </section>
    </>
  );
}

export default DestinationsPage;

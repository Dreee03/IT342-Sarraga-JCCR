import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
// Note: this file is lazy-imported from DestinationsPage to avoid loading leaflet in test env
import { CircleMarker, MapContainer, Marker, Polyline, Popup, TileLayer, useMap, ZoomControl } from "react-leaflet";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import "leaflet/dist/leaflet.css";

const defaultCenter = { lat: 10.3157, lng: 123.8854 }; // Cebu City
const philippinesBounds = L.latLngBounds([4.5, 116.0], [21.5, 127.0]);

const popupImageByRegion = {
  "Metro Manila": "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=600&q=80",
  "Cebu City": "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=600&q=80",
  "Busay Highlands": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80",
  "Mactan & Coast": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
  "North Cebu Islands": "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80",
  "South Cebu": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80"
};

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow
});

function MapBoundsController() {
  const map = useMap();
  useEffect(() => {
    map.setMaxBounds(philippinesBounds);
    map.setMinZoom(5);
    map.setMaxZoom(18);
    map.panInsideBounds(philippinesBounds, { animate: false });
  }, [map]);
  return null;
}

function MapFocusController({ destination, userPosition, routeGeo }) {
  const map = useMap();
  const lastFocusRef = useRef("");

  useEffect(() => {
    if (!destination) return;
    const focusKey = `${destination.latitude}:${destination.longitude}:${routeGeo ? routeGeo.length : 0}:${userPosition ? `${userPosition.latitude}:${userPosition.longitude}` : "none"}`;
    if (lastFocusRef.current === focusKey) return;

    lastFocusRef.current = focusKey;

    if (userPosition && routeGeo && routeGeo.length > 1) {
      const bounds = L.latLngBounds([
        [userPosition.latitude, userPosition.longitude],
        [destination.latitude, destination.longitude]
      ]);
      map.flyToBounds(bounds.pad(0.28), { duration: 1.4, animate: true });
      return;
    }

    map.flyTo([destination.latitude, destination.longitude], 12.5, { duration: 1.2, animate: true });
  }, [destination, map, routeGeo, userPosition]);

  return null;
}

function RecenterButton({ position }) {
  const map = useMap();
  return (
    <button
      onClick={() => {
        if (position) map.flyTo([position.latitude, position.longitude], 15, { duration: 0.8, animate: true });
      }}
      style={{ position: "absolute", right: "0.75rem", top: "0.75rem", zIndex: 400 }}
      type="button"
    >
      Recenter
    </button>
  );
}

function getDirectDistanceKm(from, to) {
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

export default function TouristMap({ destinations = [], selectedDestination = null, onSelect = () => {}, trackUser = false, mapType = "satellite", roleMode = "customer", onRouteUpdate = () => {} }) {
  const [userPosition, setUserPosition] = useState(null);
  const [routeGeo, setRouteGeo] = useState(null);
  const [routeSummary, setRouteSummary] = useState(null);
  const watcherRef = useRef(null);
  const routeCacheRef = useRef(new Map());
  const geolocationStartedRef = useRef(false);

  useEffect(() => {
    if (!navigator.geolocation || geolocationStartedRef.current) return undefined;
    geolocationStartedRef.current = true;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPosition({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      },
      () => setUserPosition(null),
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 8000 }
    );

    if (trackUser) {
      watcherRef.current = navigator.geolocation.watchPosition(
        (pos) => setUserPosition({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
        () => setUserPosition(null),
        { enableHighAccuracy: true, maximumAge: 5000, timeout: 8000 }
      );
    }

    return () => {
      if (watcherRef.current) navigator.geolocation.clearWatch(watcherRef.current);
    };
  }, [trackUser]);

  const fetchRoute = useCallback(async (to) => {
    if (!userPosition || !to) return;

    const safeFixed = (v, d = 3) => (Number.isFinite(v) ? Number(v).toFixed(d) : "na");
    const cacheKey = `${safeFixed(userPosition.latitude)},${safeFixed(userPosition.longitude)}->${safeFixed(to.latitude)},${safeFixed(to.longitude)}`;
    const cachedRoute = routeCacheRef.current.get(cacheKey);
    if (cachedRoute) {
      setRouteGeo(cachedRoute.coords);
      setRouteSummary(cachedRoute.summary);
      onRouteUpdate({
        userPosition,
        destination: to,
        distanceKm: cachedRoute.summary.distanceKm,
        durationMin: cachedRoute.summary.durationMin,
        routeGeo: cachedRoute.coords
      });
      return;
    }

    try {
      const src = `${userPosition.longitude},${userPosition.latitude}`;
      const dst = `${to.longitude},${to.latitude}`;
      // public OSRM demo server - for production use consider your own routing service or Mapbox Directions
      const url = `https://router.project-osrm.org/route/v1/driving/${src};${dst}?overview=full&geometries=geojson`;
      const res = await fetch(url);
      const json = await res.json();
      if (json.routes && json.routes[0]) {
        const coords = json.routes[0].geometry.coordinates.map((c) => [c[1], c[0]]);
        const secs = json.routes[0].duration || 0;
        const meters = json.routes[0].distance || 0;
        const mins = Math.round(secs / 60);
        const summary = { distanceKm: meters / 1000, durationMin: mins };

        routeCacheRef.current.set(cacheKey, { coords, summary });
        setRouteGeo(coords);
        setRouteSummary(summary);
        onRouteUpdate({
          userPosition,
          destination: to,
          distanceKm: summary.distanceKm,
          durationMin: summary.durationMin,
          routeGeo: coords
        });
      }
    } catch (e) {
      // fail silently; routing may be blocked by CORS or network
      // console.error(e);
    }
  }, [onRouteUpdate, userPosition]);

  useEffect(() => {
    if (selectedDestination && userPosition) {
      fetchRoute(selectedDestination);
    } else {
      setRouteGeo(null);
      setRouteSummary(null);
      onRouteUpdate({
        userPosition,
        destination: selectedDestination,
        distanceKm: null,
        durationMin: null,
        routeGeo: null
      });
    }
  }, [onRouteUpdate, selectedDestination, userPosition, fetchRoute]);

  const markers = useMemo(() => destinations.map((d) => ({
    key: d.name,
    position: [d.latitude, d.longitude],
    name: d.name,
    description: d.description,
    image: popupImageByRegion[d.region] || "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=600&q=80",
    raw: d
  })), [destinations]);
  const wrapperRef = useRef(null);

  function MapResizeController() {
    const map = useMap();
    // lazy load hook to avoid top-level imports in testing environments
    // we call invalidateSize via ResizeObserver on wrapperRef
    useEffect(() => {
      if (!map || !wrapperRef.current) return undefined;

      const ro = window.ResizeObserver ? new ResizeObserver(() => { try { map.invalidateSize({ animate: true }); } catch (e) {} }) : null;
      if (ro) try { ro.observe(wrapperRef.current); } catch (e) {}

      const onWindow = () => { try { map.invalidateSize({ animate: true }); } catch (e) {} };
      window.addEventListener('resize', onWindow);
      window.addEventListener('orientationchange', onWindow);

      // initial sync
      try { map.invalidateSize({ animate: false }); } catch (e) {}

      return () => {
        window.removeEventListener('resize', onWindow);
        window.removeEventListener('orientationchange', onWindow);
        if (ro && wrapperRef.current) ro.unobserve(wrapperRef.current);
        if (ro) ro.disconnect();
      };
    }, [map]);

    return null;
  }

  return (
    <div ref={wrapperRef} style={{ height: "100%", width: "100%", position: "relative" }}>
      <MapContainer center={[defaultCenter.lat, defaultCenter.lng]} zoom={11} style={{ height: "100%", width: "100%" }} zoomControl={false} maxBounds={philippinesBounds} maxBoundsViscosity={0.92}>
        <ZoomControl position="bottomright" />
        {mapType === "street" ? (
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
        ) : (
          <TileLayer
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, and the GIS User Community'
          />
        )}

        <MapResizeController />
        <MapBoundsController />
        <MapFocusController destination={selectedDestination} userPosition={userPosition} routeGeo={routeGeo} />

        {userPosition ? (
          <>
            <CircleMarker center={[userPosition.latitude, userPosition.longitude]} radius={14} pathOptions={{ color: "#d4af37", fillColor: "#d4af37", fillOpacity: 0.18, weight: 2 }} />
            <CircleMarker center={[userPosition.latitude, userPosition.longitude]} radius={6} pathOptions={{ color: "#ffffff", fillColor: "#ffffff", fillOpacity: 0.92, weight: 2 }} />
          </>
        ) : null}

        {markers.map((m) => (
          <Marker
            key={m.key}
            position={m.position}
            eventHandlers={{
              click: (event) => {
                onSelect(m.raw);
                event.target.openPopup();
              },
              mouseover: (event) => event.target.openPopup()
            }}
          >
                <Popup>
              <div style={{ width: "13.75rem", display: "grid", gap: "0.5rem" }}>
                <div style={{ width: "100%", height: "6rem", borderRadius: "0.5rem", backgroundImage: `url(${m.image})`, backgroundSize: "cover", backgroundPosition: "center" }} />
                <strong>{m.name}</strong>
                <p style={{ margin: 0, color: "#4b5563", lineHeight: 1.35 }}>{m.description}</p>
                <p style={{ margin: 0, color: "#4b5563", fontWeight: 700 }}>
                  {getDirectDistanceKm(userPosition, m.raw) !== null
                    ? `${getDirectDistanceKm(userPosition, m.raw).toFixed(1)} km away`
                    : "Enable location to see distance"}
                </p>
                <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.25rem", alignItems: "center" }}>
                  <button onClick={() => onSelect(m.raw)} style={{ padding: "0.375rem 0.5rem" }}>{roleMode === "staff" ? "Set drop-off" : "Select"}</button>
                    <button onClick={() => fetchRoute(m.raw)} style={{ padding: "0.375rem 0.5rem" }}>{roleMode === "staff" ? "Locate vehicle" : "Navigate to it"}</button>
                  {routeSummary ? <span style={{ marginLeft: "0.375rem", fontWeight: 700 }}>{routeSummary.durationMin} min</span> : null}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {routeGeo ? <Polyline positions={routeGeo} pathOptions={{ color: "#d4af37", weight: 5, opacity: 0.95 }} /> : null}

        <RecenterButton position={userPosition} />
      </MapContainer>
    </div>
  );
}

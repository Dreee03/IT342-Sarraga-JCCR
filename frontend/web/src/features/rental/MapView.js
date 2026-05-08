import React from "react";

// Simple embed using OpenStreetMap iframe centered on first point or Manila as default
export default function MapView({ points = [] }) {
  const lat = points.length > 0 ? points[0].latitude : 14.5995;
  const lng = points.length > 0 ? points[0].longitude : 120.9842;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.1}%2C${lat - 0.05}%2C${lng + 0.1}%2C${lat + 0.05}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <div style={{ marginTop: 12 }}>
      <h4 style={{ margin: "0 0 8px", color: "#111111" }}>Pickup Area Preview</h4>
      <p style={{ margin: "0 0 10px", color: "#4b5563", fontSize: 14 }}>Use this map to confirm your preferred pickup area before finalizing your reservation.</p>
      <div style={{ height: 300, borderRadius: 16, overflow: "hidden", border: "1px solid rgba(212,175,55,0.25)" }}>
      <iframe
        title="Pickup area map"
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        src={src}
      ></iframe>
      </div>
    </div>
  );
}

import React from "react";

// Simple embed using OpenStreetMap iframe centered on first point or Manila as default
export default function MapView({ points = [], title = "Pickup Area Preview", description = "Use this map to confirm your preferred pickup area before finalizing your reservation." }) {
  const lat = points.length > 0 ? points[0].latitude : 14.5995;
  const lng = points.length > 0 ? points[0].longitude : 120.9842;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.1}%2C${lat - 0.05}%2C${lng + 0.1}%2C${lat + 0.05}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <div style={{ marginTop: 12, height: "100%", display: "grid", gridTemplateRows: "auto auto minmax(0, 1fr)", gap: 8 }}>
      <h4 style={{ margin: 0, color: "#111111" }}>{title}</h4>
      <p style={{ margin: 0, color: "#4b5563", fontSize: 14 }}>{description}</p>
      <div style={{ minHeight: 240, height: "100%", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(212,175,55,0.25)" }}>
        <iframe
          title={title}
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

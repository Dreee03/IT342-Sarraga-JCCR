import React from "react";
import Header from "./Header";

export default function Layout({ user, onLogout, children, selectedLocation, locationOptions, onLocationChange, pendingCount = 0 }) {

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <Header
          user={user}
          onLogout={onLogout}
          selectedLocation={selectedLocation}
          locationOptions={locationOptions}
          onLocationChange={onLocationChange}
          pendingCount={pendingCount}
        />

        <main style={styles.main}>{children}</main>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    color: "#f8fafc",
    background:
      "radial-gradient(circle at top left, rgba(212, 175, 55, 0.12), transparent 28%), radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.04), transparent 18%), linear-gradient(180deg, #070707 0%, #111111 100%)",
    padding: 0
  },
  shell: {
    width: "100%",
    margin: "0 auto",
    display: "grid",
    gap: 0
  },
  main: {
    width: "100%",
    padding: "1.125rem clamp(1rem, 2vw, 1.5rem)"
  }
};

import React, { createContext, useCallback, useEffect, useState } from "react";
import api from "../lib/api";

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    const email = localStorage.getItem("jccr_userEmail");
    const role = localStorage.getItem("jccr_userRole");
    const token = localStorage.getItem("jccr_token");
    return email ? { email, role, token } : null;
  });

  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState({ cars: false, bookings: false, user: false });

  const refreshCars = useCallback(async () => {
    setLoading((s) => ({ ...s, cars: true }));
    try {
      const res = await api.get("/api/rental/cars");
      setCars(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      setCars([]);
    } finally {
      setLoading((s) => ({ ...s, cars: false }));
    }
  }, []);

  const refreshBookings = useCallback(async () => {
    setLoading((s) => ({ ...s, bookings: true }));
    try {
      const res = await api.get("/api/rental/bookings");
      setBookings(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      setBookings([]);
    } finally {
      setLoading((s) => ({ ...s, bookings: false }));
    }
  }, []);

  useEffect(() => {
    refreshCars();
  }, [refreshCars]);

  useEffect(() => {
    if (user) refreshBookings();
  }, [user, refreshBookings]);

  const login = useCallback((email, role, token) => {
    localStorage.setItem("jccr_userEmail", email);
    localStorage.setItem("jccr_userRole", role);
    if (token) localStorage.setItem("jccr_token", token);
    setUser({ email, role, token });
    refreshBookings();
  }, [refreshBookings]);

  const logout = useCallback(() => {
    localStorage.removeItem("jccr_userEmail");
    localStorage.removeItem("jccr_userRole");
    localStorage.removeItem("jccr_token");
    setUser(null);
    setBookings([]);
  }, []);

  return (
    <AppContext.Provider
      value={{ user, setUser, cars, bookings, loading, refreshCars, refreshBookings, login, logout }}
    >
      {children}
    </AppContext.Provider>
  );
}

export default AppContext;

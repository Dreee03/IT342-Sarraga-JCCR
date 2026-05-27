import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import DashboardPage from "./DashboardPage";
import { AppContext } from "../../context/AppContext";

const originalFetch = global.fetch;

beforeEach(() => {
  window.history.pushState({}, "", "/dashboard");
  localStorage.clear();
  global.fetch = jest.fn(async (input) => {
    const url = typeof input === "string" ? input : input.url;

    if (url.includes("/api/admin/dashboard")) {
      return {
        ok: true,
        json: async () => ({
          totalUsers: 3,
          totalCars: 2,
          totalBookings: 1,
          recentUsers: []
        })
      };
    }

    if (url.includes("/api/rental/cars")) {
      return {
        ok: true,
        json: async () => ([
          {
            id: 1,
            ownerEmail: "owner@example.com",
            makeModel: "BMW M3 Series Limited",
            description: "Test vehicle",
            pricePerDay: 8800,
            latitude: 14.5547,
            longitude: 121.0244
          }
        ])
      };
    }

    return {
      ok: true,
      json: async () => ([])
    };
  });
});

afterEach(() => {
  global.fetch = originalFetch;
});

describe("DashboardPage", () => {
  const createContextValue = (email, role) => ({
    user: { email, role },
    setUser: jest.fn(),
    cars: [],
    bookings: [],
    loading: { cars: false, bookings: false, user: false },
    refreshCars: jest.fn(),
    refreshBookings: jest.fn(),
    login: jest.fn(),
    logout: jest.fn()
  });

  const renderPage = (element, email, role, route = "/dashboard") =>
    render(
      <AppContext.Provider value={createContextValue(email, role)}>
        <MemoryRouter initialEntries={[route]}>{element}</MemoryRouter>
      </AppContext.Provider>
    );

  it("renders the top navigation and featured content", async () => {
    renderPage(<DashboardPage userEmail="driver@example.com" userRole="CUSTOMER" onLogout={jest.fn()} />, "driver@example.com", "CUSTOMER");

    expect(screen.getByRole("link", { name: /dashboard/i })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /my profile/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /support/i })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /open account menu/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /open account menu/i }));
    expect(await screen.findByRole("menu", { name: /account menu/i })).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: /my profile/i })).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: /support/i })).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: /logout/i })).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByRole("searchbox", { name: /search marketplace vehicles/i })).toBeInTheDocument();
      expect(screen.getByRole("heading", { name: /marketplace/i })).toBeInTheDocument();
    });
  });

  it("opens the booking form when a car is selected", async () => {
    renderPage(<DashboardPage userEmail="driver@example.com" userRole="CUSTOMER" onLogout={jest.fn()} />, "driver@example.com", "CUSTOMER");

    const reserveButtons = await screen.findAllByRole("button", { name: /reserve/i });
    fireEvent.click(reserveButtons[0]);

    expect(screen.getByRole("heading", { name: /booking center/i })).toBeInTheDocument();
  });

  it("filters the marketplace by search text", async () => {
    renderPage(<DashboardPage userEmail="driver@example.com" userRole="CUSTOMER" onLogout={jest.fn()} />, "driver@example.com", "CUSTOMER");

    await waitFor(() => {
      expect(screen.getByRole("searchbox", { name: /search marketplace vehicles/i })).toBeInTheDocument();
      expect(screen.getByRole("heading", { name: /bmw m3 series limited/i })).toBeInTheDocument();
    });

    fireEvent.change(screen.getByRole("searchbox", { name: /search marketplace vehicles/i }), {
      target: { value: "toyota" }
    });

    expect(screen.queryByRole("heading", { name: /bmw m3 series limited/i })).not.toBeInTheDocument();
  });

  it("opens the fleet management page for a car owner", async () => {
    renderPage(<DashboardPage userEmail="owner@example.com" userRole="CAR_OWNER" onLogout={jest.fn()} />, "owner@example.com", "CAR_OWNER", "/fleet");

    expect(await screen.findByRole("heading", { name: /fleet management/i })).toBeInTheDocument();
  });

  it("opens the admin dashboard for an administrator", async () => {
    renderPage(<DashboardPage userEmail="admin@example.com" userRole="ADMINISTRATOR" onLogout={jest.fn()} />, "admin@example.com", "ADMINISTRATOR", "/admin");

    expect(await screen.findByRole("heading", { name: /admin dashboard/i })).toBeInTheDocument();
  });
});
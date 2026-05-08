import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import DashboardPage from "./DashboardPage";

describe("DashboardPage", () => {
  it("renders the top navigation and featured content", () => {
    render(<DashboardPage userEmail="driver@example.com" userRole="CUSTOMER" onLogout={jest.fn()} />);

    expect(screen.getByRole("button", { name: /discover/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /logout/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /recommended/i })).toBeInTheDocument();
  });

  it("opens the booking form when a car is selected", () => {
    render(<DashboardPage userEmail="driver@example.com" userRole="CUSTOMER" onLogout={jest.fn()} />);

    fireEvent.click(screen.getAllByRole("button", { name: /book car/i })[0]);

    expect(screen.getByRole("heading", { name: /reserve bmw m3 series limited/i })).toBeInTheDocument();
  });
});
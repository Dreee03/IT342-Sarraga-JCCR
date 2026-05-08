import { fireEvent, render, screen } from "@testing-library/react";
import AuthTabs from "./AuthTabs";

describe("AuthTabs", () => {
  it("switches between login and register", () => {
    const setPage = jest.fn();

    render(<AuthTabs page="login" setPage={setPage} />);

    fireEvent.click(screen.getByRole("tab", { name: /create account/i }));
    expect(setPage).toHaveBeenCalledWith("register");

    fireEvent.click(screen.getByRole("tab", { name: /sign in/i }));
    expect(setPage).toHaveBeenCalledWith("login");
  });
});
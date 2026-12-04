import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth } from "../auth/useAuth";
import SignInView from "./SignInView";

vi.mock("../auth/useAuth", () => ({
  useAuth: vi.fn(),
}));

describe("SignInView", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders HelloFirebase branding, overview cards, and triggers Google sign-in", () => {
    const signIn = vi.fn().mockResolvedValue(undefined);

    vi.mocked(useAuth).mockReturnValue({
      user: null,
      loading: false,
      isAuthenticated: false,
      accessState: null,
      normalizedEmail: null,
      errorMessage: null,
      refreshAccessState: vi.fn(),
      signIn,
      signOut: vi.fn(),
    });

    render(<SignInView />);

    expect(screen.getByText("HelloFirebase")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Welcome to HelloFirebase" })).toBeInTheDocument();
    expect(screen.getByText("Private & Shared Notes")).toBeInTheDocument();
    expect(screen.getByText("Allow-List Access")).toBeInTheDocument();
    expect(screen.getByText("Firebase Security")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Sign in with Google" }));
    expect(signIn).toHaveBeenCalledTimes(1);
  });

  it("renders an alert when an authentication error is present", () => {
    vi.mocked(useAuth).mockReturnValue({
      user: null,
      loading: false,
      isAuthenticated: false,
      accessState: null,
      normalizedEmail: null,
      errorMessage: "Popup closed before completing sign-in.",
      refreshAccessState: vi.fn(),
      signIn: vi.fn(),
      signOut: vi.fn(),
    });

    render(<SignInView />);

    expect(screen.getByRole("alert")).toHaveTextContent("Popup closed before completing sign-in.");
  });
});

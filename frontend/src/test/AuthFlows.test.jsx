import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import { LanguageProvider } from "../context/LanguageContext";
import { Login } from "../pages/Login";
import { reinsertQuestion, shuffleOptions } from "../pages/MasteryQuiz";
import { MathSymbols } from "../pages/MathSymbols";
import { Register } from "../pages/Register";

vi.mock("../context/AuthContext", () => ({
  useAuth: () => ({
    user: null,
    loading: false,
    login: vi.fn(),
    logout: vi.fn(),
    refreshUser: vi.fn(),
  }),
}));

describe("Magizh Maths Academy Auth UI", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders Login page with Google button, language toggle, and show/hide password", () => {
    render(
      <LanguageProvider>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </LanguageProvider>
    );

    expect(screen.getByText(/Welcome back!/i)).toBeInTheDocument();
    expect(screen.getByText(/Continue with Google/i)).toBeInTheDocument();

    const passwordInput = screen.getByLabelText(/^Password$/i);
    expect(passwordInput).toHaveAttribute("type", "password");

    const toggleBtn = screen.getByRole("button", { name: /Show password/i });
    fireEvent.click(toggleBtn);
    expect(passwordInput).toHaveAttribute("type", "text");

    // Switch to Tamil
    fireEvent.click(screen.getByRole("button", { name: "தமிழ்" }));
    expect(screen.getByText(/மீண்டும் வருக!/i)).toBeInTheDocument();
  });

  it("shows student-friendly error when passwords do not match on Register", () => {
    render(
      <LanguageProvider>
        <MemoryRouter>
          <Register />
        </MemoryRouter>
      </LanguageProvider>
    );

    fireEvent.change(screen.getByLabelText(/Full name/i), { target: { value: "Kavin" } });
    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: "kavin@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: "Password123" } });
    fireEvent.change(screen.getByLabelText(/Confirm password/i), {
      target: { value: "Mismatch123" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Register/i }));
    expect(screen.getByRole("alert")).toHaveTextContent("Passwords do not match.");
  });

  it("switches Mathematical Symbols explanations between English and Tamil", () => {
    render(
      <LanguageProvider>
        <MemoryRouter>
          <MathSymbols />
        </MemoryRouter>
      </LanguageProvider>
    );

    expect(screen.getByText(/Both sides have the exact same value/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "தமிழ்" }));
    expect(screen.getByText(/இரு பக்கங்களின் மதிப்பும் ஒரே அளவாக/i)).toBeInTheDocument();
  });

  it("re-inserts missed quiz questions 2 slots later with shuffled options", () => {
    const q1 = { id: "q1", options_json: ["A", "B", "C", "D"] };
    const rest = [
      { id: "q2", options_json: ["1", "2"] },
      { id: "q3", options_json: ["3", "4"] },
      { id: "q4", options_json: ["5", "6"] },
    ];
    const nextQueue = reinsertQuestion(rest, q1, 2);
    expect(nextQueue.map((q) => q.id)).toEqual(["q2", "q3", "q1", "q4"]);
    expect(nextQueue[2].isRepeat).toBe(true);
    expect(shuffleOptions(q1.options_json).map((o) => o.originalIndex).sort()).toEqual([0, 1, 2, 3]);
  });
});

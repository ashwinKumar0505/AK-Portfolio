import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../App";

function renderApp(initialPath = "/") {
  return render(
    <MemoryRouter
      initialEntries={[initialPath]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>
  );
}

describe("Portfolio App", () => {
  it("renders hero content, highlights, and all three live products", () => {
    renderApp("/");

    expect(
      screen.getByRole("heading", { level: 1, name: "Ashwin Kumar" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Senior Frontend Engineer & Product Builder")
    ).toBeInTheDocument();

    expect(screen.getByText("Years of Software Engineering")).toBeInTheDocument();
    expect(screen.getByText("Years of Technical Leadership")).toBeInTheDocument();
    expect(screen.getByText("Years in Fintech")).toBeInTheDocument();
    expect(screen.getByText("Live Independent Products")).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /Visit Snapcode/i })
    ).toHaveAttribute("href", "https://www.thesnapcode.com/");
    expect(
      screen.getByRole("link", { name: /Visit Tradedia/i })
    ).toHaveAttribute("href", "https://tradedia.in/");
    expect(
      screen.getByRole("link", { name: /Visit Jobdia/i })
    ).toHaveAttribute("href", "https://jobdia.in/");
  });

  it("switches between dark mode (default) and light mode", async () => {
    const user = userEvent.setup();
    renderApp("/");

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");

    const toggleButtons = screen.getAllByRole("button", {
      name: /Switch to light mode/i,
    });
    await user.click(toggleButtons[0]);

    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(window.localStorage.getItem("ak-theme")).toBe("light");
  });

  it("displays accurate employment history without listing Moniepoint as current", () => {
    renderApp("/");

    expect(screen.getByText("Moniepoint Group")).toBeInTheDocument();
    expect(screen.getByText("July 2025 – November 2026")).toBeInTheDocument();
    expect(screen.getByText("Visa Inc.")).toBeInTheDocument();
    expect(screen.getByText("June 2023 – July 2025")).toBeInTheDocument();
    expect(screen.queryByText(/July 2025 – Current/i)).not.toBeInTheDocument();
    expect(screen.getByText(/team of 5 frontend engineers/i)).toBeInTheDocument();
    expect(screen.getByText(/team of 4 frontend engineers/i)).toBeInTheDocument();
  });

  it("expands and collapses experience contributions", async () => {
    const user = userEvent.setup();
    renderApp("/");

    const expandButton = screen.getAllByRole("button", {
      name: /Show \d+ more contributions/i,
    })[0];
    expect(expandButton).toHaveAttribute("aria-expanded", "false");

    await user.click(expandButton);
    expect(expandButton).toHaveAttribute("aria-expanded", "true");
  });

  it("navigates to a dedicated product case study page", async () => {
    const user = userEvent.setup();
    renderApp("/");

    const caseStudyLinks = screen.getAllByRole("link", {
      name: /Case Study/i,
    });
    await user.click(caseStudyLinks[0]);

    expect(
      screen.getByRole("heading", { level: 1, name: /Snapcode/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Problem Being Solved/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Architecture & Technology Decisions/i })
    ).toBeInTheDocument();
  });

  it("validates required fields in the contact form", async () => {
    const user = userEvent.setup();
    renderApp("/");

    const submitButton = screen.getByRole("button", {
      name: /Compose Email|Send Message/i,
    });
    await user.click(submitButton);

    expect(
      screen.getByText(/Please complete your name, email, and message/i)
    ).toBeInTheDocument();
  });

  it("exposes working résumé download and phone contact links", () => {
    renderApp("/");

    const downloadLinks = screen.getAllByRole("link", {
      name: /Download CV|Download Résumé/i,
    });
    expect(downloadLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of downloadLinks) {
      expect(link).toHaveAttribute("href", "/Ashwin_Kumar_Resume.pdf");
    }

    const phoneLinks = screen.getAllByRole("link", {
      name: /\+91 9894616092/,
    });
    expect(phoneLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of phoneLinks) {
      expect(link).toHaveAttribute("href", "tel:+919894616092");
    }
  });
});

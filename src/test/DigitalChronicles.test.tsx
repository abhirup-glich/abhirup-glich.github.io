import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ChroniclesGateway from "../components/chronicles/ChroniclesGateway";
import DigitalChronicles from "../components/chronicles/DigitalChronicles";
import { CHRONICLES_CHAPTERS } from "../components/chronicles/chroniclesData";

beforeEach(() => {
  vi.clearAllMocks();
  window.matchMedia = vi.fn().mockImplementation((query) => ({
    matches: true, // keep motion deterministic in jsdom
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
});

describe("The Digital Chronicles", () => {
  it("defines 8 unique chapters from The Origin to The Convergence", () => {
    expect(CHRONICLES_CHAPTERS).toHaveLength(8);
    const titles = CHRONICLES_CHAPTERS.map((c) => c.title);
    expect(titles).toEqual([
      "The Origin",
      "The Architect",
      "The Machine",
      "The Shadow",
      "The Interface",
      "The Intelligence",
      "The Network",
      "The Convergence",
    ]);
    expect(new Set(CHRONICLES_CHAPTERS.map((c) => c.slug)).size).toBe(8);
  });

  it("renders the thin gateway section with exact copy and enter trigger", () => {
    const onEnter = vi.fn();
    render(<ChroniclesGateway onEnter={onEnter} />);

    expect(
      screen.getByText("BEYOND THE CODE — A DIGITAL CHRONICLE")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Every skill has a story. Discover mine.")
    ).toBeInTheDocument();

    const btn = screen.getByRole("button", { name: /ENTER THE CHRONICLES/i });
    fireEvent.click(btn);
    expect(onEnter).toHaveBeenCalledTimes(1);
  });

  it("supports chapter navigation and keyboard Escape exit", () => {
    const onSelectChapter = vi.fn();
    const onExit = vi.fn();
    render(
      <DigitalChronicles
        chapterIndex={0}
        onSelectChapter={onSelectChapter}
        onExit={onExit}
      />
    );

    expect(
      screen.getByRole("heading", { name: "The Origin", level: 1 })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Python/i).length).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByRole("button", { name: /Continue the Story/i }));
    expect(onSelectChapter).toHaveBeenCalledWith(1);

    fireEvent.click(
      screen.getByRole("button", { name: /Chapter 04: The Shadow/i })
    );
    expect(onSelectChapter).toHaveBeenCalledWith(3);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onExit).toHaveBeenCalledTimes(1);
  });

  it("renders Chapter 08 Convergence quote and all four finale actions", () => {
    const onSelectChapter = vi.fn();
    const onExit = vi.fn();
    render(
      <DigitalChronicles
        chapterIndex={7}
        onSelectChapter={onSelectChapter}
        onExit={onExit}
      />
    );

    expect(
      screen.getByText(/I don't just build technology\. I explore it, create it, and secure it\./i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Explore My Projects/i })
    ).toBeInTheDocument();
    const ghLink = screen.getByRole("link", { name: /View My GitHub/i });
    expect(ghLink).toHaveAttribute("href", "https://github.com/abhirup-glich");
    expect(
      screen.getByRole("button", { name: /Contact Me/i })
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("button", { name: /Return to Portfolio/i }).length
    ).toBeGreaterThanOrEqual(1);
  });
});

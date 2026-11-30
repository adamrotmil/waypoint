import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AskPage } from "./AskPage";

vi.mock("../../api/client", () => ({
  ask: vi.fn(async () => ({
    text: "Store packs at 40 to 60% charge [1].",
    citations: [
      {
        index: 1,
        sourceId: "doc-battery",
        quote: "Store packs at 40 to 60% charge.",
      },
    ],
  })),
}));

describe("AskPage", () => {
  it("shows the question and then the answer", async () => {
    render(<AskPage />);
    await userEvent.type(
      screen.getByLabelText("Your question"),
      "How should we store batteries?{Enter}",
    );

    expect(
      screen.getByText("How should we store batteries?"),
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/Store packs at 40 to 60% charge/),
    ).toBeInTheDocument();
  });

  it("clears the box after sending", async () => {
    render(<AskPage />);
    const box = screen.getByLabelText("Your question");
    await userEvent.type(box, "Preflight checklist?{Enter}");
    expect(box).toHaveValue("");
  });
});

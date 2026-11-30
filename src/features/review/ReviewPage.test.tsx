import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { resetMockData } from "../../api/client";
import { ReviewPage } from "./ReviewPage";

beforeEach(() => resetMockData());

describe("ReviewPage", () => {
  it("lists the actions waiting for review", async () => {
    render(<ReviewPage />);
    expect(
      await screen.findByText("Quarantine battery lot B-17"),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(5);
  });

  it("marks an action approved", async () => {
    render(<ReviewPage />);
    const card = (
      await screen.findByText("Quarantine battery lot B-17")
    ).closest("article");
    if (!card) throw new Error("card not found");
    await userEvent.click(
      within(card).getByRole("button", { name: "Approve" }),
    );
    expect(await within(card).findByText("approved")).toBeInTheDocument();
    expect(
      within(card).queryByRole("button", { name: "Approve" }),
    ).not.toBeInTheDocument();
  });
});

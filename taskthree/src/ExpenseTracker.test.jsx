
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ExpenseTracker from "./ExpenseTracker";

describe("ExpenseTracker", () => {

  // Test 1: Successfully add an expense
  it("adds a food expense successfully", async () => {
    const user = userEvent.setup();

    render(<ExpenseTracker />);

    await user.type(
      screen.getByLabelText(/amount/i),
      "250"
    );

    await user.click(
      screen.getByRole("button", { name: /add expense/i })
    );

    expect(screen.getByText("food - 250 cents")).toBeTruthy();
    expect(screen.getByText("Total: 250 cents")).toBeTruthy();
  });

  // Test 2: Add expense in another category
  it("adds a travel expense", async () => {
    const user = userEvent.setup();

    render(<ExpenseTracker />);

    await user.selectOptions(
      screen.getByLabelText(/category/i),
      "travel"
    );

    await user.type(
      screen.getByLabelText(/amount/i),
      "400"
    );

    await user.click(
      screen.getByRole("button", { name: /add expense/i })
    );

    expect(screen.getByText("travel - 400 cents")).toBeTruthy();
    expect(screen.getByText("Travel: 400 cents")).toBeTruthy();
  });

  // Test 3: Reject invalid input
  it("rejects invalid amount", async () => {
    const user = userEvent.setup();

    render(<ExpenseTracker />);

    await user.type(
      screen.getByLabelText(/amount/i),
      "abc"
    );

    await user.click(
      screen.getByRole("button", { name: /add expense/i })
    );

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("No expenses added")).toBeTruthy();
  });

  // Test 4: Accessible validation feedback
  it("shows accessible validation error", async () => {
    const user = userEvent.setup();

    render(<ExpenseTracker />);

    const amountInput = screen.getByLabelText(/amount/i);

    await user.type(amountInput, "0");

    await user.click(
      screen.getByRole("button", { name: /add expense/i })
    );

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(amountInput.getAttribute("aria-invalid")).toBe("true");
    expect(amountInput.getAttribute("aria-describedby")).toBe("amount-error");
  });

});

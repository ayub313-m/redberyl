
import React, { useState } from "react";
import { totalsByCategory } from "./totals";

function ExpenseTracker() {
  const [expenses, setExpenses] = useState([]);
  const [category, setCategory] = useState("food");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const summary = totalsByCategory(expenses);

  function handleSubmit(e) {
    e.preventDefault();

    // Accept digits only
    if (!/^\d+$/.test(amount)) {
      setError("Please enter digits only");
      return;
    }

    const value = Number(amount);

    // Must be a positive safe integer
    if (!Number.isSafeInteger(value) || value <= 0) {
      setError("Enter a positive safe integer");
      return;
    }

    // Prevent total exceeding safe integer
    if (summary.total > Number.MAX_SAFE_INTEGER - value) {
      setError("Total exceeds the safe integer limit");
      return;
    }

    // Add valid expense
    const newExpense = {
      id: crypto.randomUUID(),
      category: category,
      amountCents: value
    };

    setExpenses((previous) => [...previous, newExpense]);

    setAmount("");
    setError("");
  }

  return (
    <div>
      <h2>Expense Tracker</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="category">Category:</label>

        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="food">Food</option>
          <option value="travel">Travel</option>
          <option value="other">Other</option>
        </select>

        <br /><br />

        <label htmlFor="amount">Amount (cents):</label>

        <input
          id="amount"
          type="text"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? "amount-error" : undefined}
        />

        {error && (
          <p id="amount-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit">Add Expense</button>
      </form>

      <h3>Expense List</h3>

      {expenses.length === 0 ? (
        <p>No expenses added</p>
      ) : (
        <ul>
          {expenses.map((expense) => (
            <li key={expense.id}>
              {expense.category} - {expense.amountCents} cents
            </li>
          ))}
        </ul>
      )}

      <h3>Category Totals</h3>
      <p>Food: {summary.food} cents</p>
      <p>Travel: {summary.travel} cents</p>
      <p>Other: {summary.other} cents</p>
      <h3>Total: {summary.total} cents</h3>
    </div>
  );
}

export default ExpenseTracker;

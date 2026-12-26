import React, { useState } from "react";

function ExpenseTracker() {
  const [expenses, setExpenses] = useState([]);
  const [category, setCategory] = useState("food");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  // Calculate total
  const total = expenses.reduce(
    (sum, expense) => sum + expense.amountCents,
    0
  );

  // Add expense
  function handleSubmit(e) {
    e.preventDefault();

    // Check amount
    if (!/^\d+$/.test(amount)) {
      setError("Please enter numbers only");
      return;
    }

    const value = Number(amount);

    if (!Number.isSafeInteger(value) || value <= 0) {
      setError("Enter a positive valid amount");
      return;
    }

    // Check maximum safe integer
    if (total > Number.MAX_SAFE_INTEGER - value) {
      setError("Total amount is too large");
      return;
    }

    // Create new expense
    const newExpense = {
      id: Date.now().toString() + Math.random().toString(36).slice(2),
      category: category,
      amountCents: value
    };

    setExpenses([...expenses, newExpense]);

    // Clear input after success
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
        />

        <br /><br />

        <button type="submit">Add Expense</button>

      </form>

      {/* Show error */}
      {error && <p role="alert">{error}</p>}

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

      <h3>Total: {total} cents</h3>
    </div>
  );
}

export default ExpenseTracker;
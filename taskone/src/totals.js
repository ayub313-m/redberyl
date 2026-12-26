function totalsByCategory(expenses) {
  const result = {
    food: 0,
    travel: 0,
    other: 0,
    total: 0
  };

  expenses.forEach((expense) => {
    result[expense.category] += expense.amountCents;
    result.total += expense.amountCents;
  });

  return result;
}

// Sample input
const expenses = [
  { id: "E1", category: "food", amountCents: 250 },
  { id: "E2", category: "travel", amountCents: 400 },
  { id: "E3", category: "food", amountCents: 150 }
];

// Print output
console.log(totalsByCategory(expenses));

// Test cases
console.assert(
  totalsByCategory(expenses).food === 400,
  "Food total should be 400"
);

console.assert(
  totalsByCategory(expenses).travel === 400,
  "Travel total should be 400"
);

console.assert(
  totalsByCategory([]).total === 0,
  "Empty expenses total should be 0"
);

console.log("All tests completed");
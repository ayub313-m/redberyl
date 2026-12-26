export function totalsByCategory(expenses) {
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
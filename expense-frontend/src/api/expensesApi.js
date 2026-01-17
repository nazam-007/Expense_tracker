export const getExpenses = async () => {
  const response = await fetch('http://localhost:4000/api/expenses');
  if (!response.ok) throw new Error('Failed to fetch');
  return response.json();
};

export const createExpense = async (expense) => {
  const response = await fetch('http://localhost:4000/api/expenses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expense),
  });
  if (!response.ok) throw new Error('Failed to create');
  return response.json();
};

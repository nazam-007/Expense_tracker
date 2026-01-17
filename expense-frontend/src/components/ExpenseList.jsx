export default function ExpenseList({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  return (
    <>
      <ul>
        {expenses.map((e) => (
          <li key={e.id}>
            {e.date} | {e.category} | ₹{e.amount}
          </li>
        ))}
      </ul>

      <h3>Total: ₹{total}</h3>
    </>
  );
}

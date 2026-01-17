import { useEffect, useState } from "react";
import { getExpenses, createExpense } from "./api/expensesApi";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Filters from "./components/Filters";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [category, setCategory] = useState("");
  const [sortByDateDesc, setSortByDateDesc] = useState(true);

  useEffect(() => {
    getExpenses().then(setExpenses);
  }, []);

  const addExpense = async (expense) => {
    // optimistic UI update
    setExpenses((prev) => [...prev, expense]);
    await createExpense(expense);
  };

  const visibleExpenses = expenses
    .filter((e) => (category ? e.category === category : true))
    .sort((a, b) =>
      sortByDateDesc ? new Date(b.date) - new Date(a.date) : 0
    );

  return (
    <div style={{ padding: 20 }}>
      <h2>Expense Tracker</h2>

      <ExpenseForm onAdd={addExpense} />

      <div style={{ marginTop: 10 }}>
        <Filters category={category} setCategory={setCategory} />

        <label style={{ marginLeft: 10 }}>
          <input
            type="checkbox"
            checked={sortByDateDesc}
            onChange={() => setSortByDateDesc((prev) => !prev)}
          />
          Sort by newest first
        </label>
      </div>

      <ExpenseList expenses={visibleExpenses} />
    </div>
  );
}

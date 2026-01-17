import { useState } from "react";
import { CATEGORIES } from "../constants/categories";

export default function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    description: "",
    date: "",
  });

  const submit = (e) => {
    e.preventDefault();

    if (!form.amount || !form.category || !form.date) return;

    onAdd({
      ...form,
      amount: Number(form.amount),
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
    });

    setForm({ amount: "", category: "", description: "", date: "" });
  };

  return (
    <form onSubmit={submit}>
      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />

      {/* ✅ Category Dropdown */}
      <select
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        <option value="">Select category</option>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <input
        placeholder="Description"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      <button type="submit">Add Expense</button>
    </form>
  );
}

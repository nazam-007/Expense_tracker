import Expense from "../models/Expense.js";

export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });  // Use createdAt for newest first
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addExpense = async (req, res) => {
  try {
    const { amount, category, description, date } = req.body;

    // Validate required fields
    if (!amount || amount <= 0 || !category || !date) {
      return res.status(400).json({ message: "Amount, category, and date are required" });
    }

    // Map frontend data to schema (description -> title)
    const expenseData = {
      title: description || `Expense on ${new Date(date).toLocaleDateString()}`,
      amount: Number(amount),
      category,
      date: new Date(date),
    };

    const expense = await Expense.create(expenseData);
    res.status(201).json(expense);
  } catch (error) {
    console.error("Add expense error:", error);  // Log for debugging
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: "Server error" });
  }
};

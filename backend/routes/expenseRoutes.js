// const express = require("express");
// const router = express.Router();
// const Expense = require("../models/Expense");

// // POST /expenses (Idempotent)
// router.post("/", async (req, res) => {
//   const { id, amount, category, description, date } = req.body;

//   if (!amount || amount <= 0 || !category || !date) {
//     return res.status(400).json({ error: "Invalid input" });
//   }

//   try {
//     await Expense.updateOne(
//       { _id: id },
//       {
//         _id: id,
//         amount: Math.round(amount * 100), // ₹ → paise
//         category,
//         description,
//         date,
//       },
//       { upsert: true }
//     );

//     res.json({ success: true });
//   } catch (err) {
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // GET /expenses
// router.get("/", async (req, res) => {
//   const { category, sort } = req.query;

//   const filter = category ? { category } : {};
//   const sortBy = sort === "date_desc" ? { date: -1 } : {};

//   const expenses = await Expense.find(filter).sort(sortBy);

//   res.json(
//     expenses.map((e) => ({
//       ...e.toObject(),
//       amount: e.amount / 100, // paise → ₹
//     }))
//   );
// });

// module.exports = router;

import express from "express";
import { getExpenses, addExpense } from "../controllers/expenseController.js";

const router = express.Router();

router.get("/", getExpenses);
router.post("/", addExpense);

export default router;


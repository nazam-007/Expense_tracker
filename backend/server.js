import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import expenseRoutes from "./routes/expenseRoutes.js";

dotenv.config();

// ✅ WAIT for DB connection before starting server
const startServer = async () => {
  try {
    await connectDB();  // Now properly awaited
    console.log("✅ MongoDB connected successfully");
    
    const app = express();
    
    app.use(cors({
      origin: ['http://localhost:3000', 'http://localhost:5173'],
      credentials: true
    }));
    
    app.use(express.json());
    
    app.use("/api/expenses", expenseRoutes);
    
    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB:", error);
    process.exit(1);  // Exit if DB fails
  }
};

startServer();

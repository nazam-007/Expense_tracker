## Expense Tracker - Full Stack MERN App
A complete expense tracking application built with React frontend and Express/MongoDB backend. Track your spending by category, date, and amount with full CRUD functionality.

✨ Features
✅ Add expenses with category, amount, description, and date

✅ View all expenses sorted by creation date (newest first)

✅ MongoDB persistence with proper validation

✅ CORS enabled for React dev servers (3000/5173 ports)

✅ RESTful API design with JSON error handling

✅ Production-ready error handling and logging

🏗️ Tech Stack
text
Frontend: React / JavaScript
Backend:  Node.js / Express.js / Mongoose
Database: MongoDB
🚀 Quick Start
Prerequisites
bash
# Install MongoDB locally or use MongoDB Atlas
# Node.js 18+ required
npm install -g nodemon  # Optional: for dev auto-restart
1. Clone & Install Backend
bash
cd backend
npm install
cp .env.example .env    # Add your MONGODB_URI
npm start              # Runs on http://localhost:4000
2. Install Frontend (separate terminal)
bash
cd frontend
npm install
npm run dev            # Runs on http://localhost:3000 or 5173
3. Test API
bash
# Test endpoints
curl http://localhost:4000/api/expenses
curl -X POST http://localhost:4000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"amount":500,"category":"Travel","description":"Taxi fare","date":"2026-01-17"}'
📁 Project Structure
text
expense-tracker/
├── backend/
│   ├── config/       # Database connection
│   ├── controllers/  # API logic
│   ├── models/       # Mongoose schemas
│   ├── routes/       # Express routes
│   ├── .env          # Environment variables
│   └── app.js        # Main server
├── frontend/         # React app
└── README.md
🔧 Environment Variables
Create .env in backend/:

text
MONGODB_URI=mongodb://127.0.0.1:27017/expense_tracker
PORT=4000
📋 API Endpoints
Method	Endpoint	Description
GET	/api/expenses	Get all expenses
POST	/api/expenses	Create new expense
POST Payload Example:

json
{
  "amount": 500,
  "category": "Travel",
  "description": "Taxi to airport",
  "date": "2026-01-17"
}

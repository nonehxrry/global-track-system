# Global-Track Inventory & Vendor Ledger System
**Developed by:** Harjit Singh Bhadauriya  
**Role:** Full Stack Development Intern (Senior Grade Assignment)

## 🚀 Project Overview
A comprehensive MERN stack application designed for real-time warehouse valuation, automated vendor payment tracking, and inventory health monitoring.

## 🛠 Tech Stack
- **Frontend:** React.js (Vite), Lucide Icons, Recharts/CSS Visualization
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Cloud)
- **State Management:** React Hooks (useState, useEffect)

## 💡 Key Logic Achievements
1. **Financial Valuation Engine:** Automatically calculates 12% GST for Electronics and applies a 5% Corporate Discount for transactions exceeding ₹1,00,000.
2. **Automated Ledger Penalties:** Implemented a dynamic 2% Late Fee trigger for 'Due' payments older than 7 days.
3. **Inventory Intelligence:** Real-time stock monitoring with red-zone highlighting and "Purchase Order Pending" badges for items below 15 units.
4. **Transaction Integrity:** Implemented "Paid" status locking where unit prices and vendor names become read-only once a transaction is settled.

## ⚙️ Setup Instructions
1. **Server:**
   - Navigate to `/server`
   - Run `npm install`
   - Ensure the `.env` file contains the provided `MONGO_URI`.
   - Run `node server.js`
2. **Client:**
   - Navigate to `/client`
   - Run `npm install`
   - Run `npm run dev`
   - Open `http://localhost:5173`

## 🧪 Demo Credentials / Data
The system is pre-loaded with test cases including:
- **MacBook Pro M3:** Demonstrates GST + Corporate Discount logic.
- **HDMI Cables:** Demonstrates Low Stock triggers.
- **Industrial Drills:** Demonstrates Late Fee application.
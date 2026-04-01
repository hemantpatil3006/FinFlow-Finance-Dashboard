# FinFlow — Finance Dashboard

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/Redux_Toolkit-2-764ABC?style=for-the-badge&logo=redux" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss" />
  <img src="https://img.shields.io/badge/Recharts-3-22C55E?style=for-the-badge" />
</p>

> A **production-grade, full-featured Financial Dashboard** built with React, Next.js App Router, Redux Toolkit, and Recharts. Featuring real-time state management, AI-style financial insights, dark/light theme, CSV/JSON export, and role-based access control.

---

## ✨ Features

### 🏠 Dashboard
- Live summary cards (Balance, Income, Expenses, Savings) from Redux state
- **Balance Overview** — animated area chart (balance/income/expenses)
- **Spending by Category** — interactive donut chart with center label
- Recent Transactions list with live Redux data
- Admin-only "Add Transaction" shortcut

### 💳 Transactions Page
- Full table with **search**, **type filter**, **category filter**, **multi-sort**
- **Add Transaction** modal (Admin only) with form validation + loading state
- **Delete** with confirmation dialog (Admin only)
- **Export as CSV or JSON** (filtered or all data)
- Empty state with clear call-to-action
- Role-aware UI (Viewer read-only notice)

### 📊 Insights Page
- **Financial Health Score** — animated semi-circle gauge (0–100)
- **Savings Rate** tracker with 20% benchmark
- **Top Expense Category** at a glance
- **Month-over-Month** spending comparison with delta %
- **Monthly Bar Chart** — Income vs Expenses (lazy-loaded)
- **Category Breakdown** with animated progress bars
- **AI Smart Insights** — personalized financial recommendations
- **Monthly Summary Table** — last 4 months

### 🎨 UI & Theme
- **Dark / Light mode toggle** (persisted to localStorage)
- CSS Custom Properties system for instant, smooth theme transitions
- Glassmorphism-inspired cards with hover animations
- Animated sections using `fadeUp` keyframes
- Fully responsive — mobile bottom navigation

### 🔐 Role-Based Access Control
- **Admin** — Add, edit, delete transactions
- **Viewer** — Read-only with info banner
- Role persisted via localStorage, switchable from Navbar

### 💾 State Management
- **Redux Toolkit** — `transactions`, `role`, `theme` slices
- **localStorage** persistence — survives page refresh
- **Memoized selectors** — `selectFilteredTransactions`, `selectSummary`
- **Custom hooks** — `useTransactionStats`, `useExport`

---

## 🛠️ Tech Stack

| Layer        | Technology                      |
|--------------|---------------------------------|
| Framework    | Next.js 16 (App Router)         |
| UI Library   | React 19                        |
| State        | Redux Toolkit 2 + react-redux   |
| Styling      | Tailwind CSS 4 + CSS Variables  |
| Charts       | Recharts 3                      |
| Icons        | Lucide React                    |
| Fonts        | Inter (Google Fonts)            |
| Persistence  | localStorage                    |
| Performance  | React.memo, useMemo, React.lazy |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css               # Design tokens + CSS variables
│   ├── layout.js                 # Root layout with StoreProvider
│   ├── page.js                   # Dashboard page
│   ├── transactions/page.js      # Transactions page
│   └── insights/page.js          # Insights page
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.js            # Collapsible sidebar + mobile nav
│   │   └── Navbar.js             # Search + role + theme toggle
│   ├── charts/
│   │   ├── BalanceChart.js       # Area chart
│   │   ├── SpendingChart.js      # Donut chart
│   │   └── MonthlyExpensesBar.js # Bar chart (lazy-loaded)
│   └── ui/
│       ├── SummaryCard.js        # Stat cards (memoized)
│       ├── RecentTransactions.js # Transactions widget
│       └── AddTransactionModal.js# Add transaction modal
│
├── store/
│   ├── index.js                  # Redux store
│   ├── transactionsSlice.js      # CRUD + filters + localStorage
│   ├── roleSlice.js              # Admin / Viewer role
│   ├── themeSlice.js             # Dark / Light theme
│   └── constants.js              # Categories, sort options
│
├── hooks/
│   ├── useTransactionStats.js    # Memoized financial analytics
│   └── useExport.js              # CSV / JSON export
│
├── providers/
│   └── StoreProvider.js          # Redux Provider + hydration
│
└── data/
    └── mockData.js               # Static mock data
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Setup

```bash
# Clone the repo
git clone https://github.com/yourusername/finflow-dashboard.git
cd finflow-dashboard/finance-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
# → Open http://localhost:3000
```

### Scripts

| Command         | Description                  |
|-----------------|------------------------------|
| `npm run dev`   | Start dev server (Turbopack) |
| `npm run build` | Production build             |
| `npm start`     | Run production server        |
| `npm run lint`  | ESLint check                 |

---

## 🔮 Future Roadmap

- [ ] Authentication — NextAuth.js
- [ ] Real API backend — Express + MongoDB
- [ ] Budget Goals — spending limits & alerts
- [ ] Mobile app — React Native

---

## 👤 Author

Built as a full-featured portfolio project demonstrating modern React, Redux Toolkit, data visualization, and premium UI design.

## 📄 License

MIT License

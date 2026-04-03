# FinanceOS — Finance Dashboard

A clean, interactive finance dashboard built with React, Redux Toolkit, and Tailwind CSS.

## Tech Stack

- **React 19** + **Vite** — fast dev experience
- **Redux Toolkit** — industry-standard state management
- **Tailwind CSS v4** — utility-first styling
- **Recharts** — composable chart library
- **React Router v6** — client-side routing
- **Lucide React** — consistent icon set
- **date-fns** — date utilities

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Features

### Dashboard Overview
- Summary cards: Total Balance, Income, Expenses, Savings Rate
- Area chart: Income vs Expenses trend over time
- Donut chart: Spending breakdown by category
- Recent transactions feed

### Transactions
- Full transaction table with 60 mock records
- Search by description or category
- Filter by category, type (income/expense)
- Sort by date or amount (asc/desc)
- CSV export

### Role-Based UI
- Switch between **Admin** and **Viewer** via the navbar dropdown
- Admin: can add, edit, and delete transactions
- Viewer: read-only access, no mutation controls

### Insights
- Top spending category
- Biggest single expense
- Month-over-month expense comparison
- Savings rate with contextual advice
- Monthly bar chart comparison
- Full category breakdown with progress bars

## State Management

Redux Toolkit with three slices:
- `transactionsSlice` — transaction CRUD + localStorage persistence
- `filtersSlice` — search, category, type, sort state
- `roleSlice` — current role with localStorage persistence

## Project Structure

```
src/
├── app/store.js
├── components/
│   ├── dashboard/
│   ├── insights/
│   ├── layout/
│   ├── transactions/
│   └── ui/
├── data/mockTransactions.js
├── features/
│   ├── filters/
│   ├── role/
│   └── transactions/
├── hooks/useFilteredTransactions.js
├── pages/
└── utils/
```

## Optional Enhancements Included

- Dark mode toggle (persistent UI state)
- LocalStorage persistence for transactions and role
- CSV export functionality
- Smooth animations and transitions
- Empty state handling throughout
- Responsive layout (mobile sidebar, stacked cards)

# ExpenseTracker AI 💰

A modern, production-ready personal expense tracking application built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## Features

- ✅ **Dashboard** – Summary cards, spending charts, recent transactions
- ✅ **Expense Management** – Add, edit, delete expenses
- ✅ **Smart Filtering** – Search, filter by category & date range, sort
- ✅ **Charts** – Monthly spending bar chart + category breakdown donut chart
- ✅ **CSV Export** – Export your expenses anytime
- ✅ **Responsive** – Works great on desktop and mobile
- ✅ **LocalStorage** – Data persists in your browser
- ✅ **Sample Data** – Pre-loaded with realistic demo expenses

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

### 3. Open in browser

Visit [http://localhost:3000](http://localhost:3000)

---

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── page.tsx                # Dashboard
│   ├── layout.tsx              # Root layout with nav
│   ├── globals.css             # Global styles
│   └── expenses/
│       ├── page.tsx            # Expenses list (search/filter)
│       ├── new/page.tsx        # Add expense form
│       └── [id]/edit/page.tsx  # Edit expense form
├── components/                 # Reusable UI components
│   ├── Navigation.tsx          # Sidebar + mobile nav
│   ├── SummaryCard.tsx         # Metric summary cards
│   ├── CategoryBadge.tsx       # Color-coded category tags
│   ├── ExpenseForm.tsx         # Add/edit form with validation
│   ├── ExpenseList.tsx         # Expense rows with actions
│   ├── DonutChart.tsx          # SVG category donut chart
│   ├── BarChart.tsx            # SVG monthly bar chart
│   └── DeleteModal.tsx         # Delete confirmation modal
└── lib/                        # Utilities and hooks
    ├── types.ts                # TypeScript type definitions
    ├── storage.ts              # localStorage CRUD operations
    ├── utils.ts                # Formatting and analytics helpers
    └── hooks/
        └── useExpenses.ts      # React state management hook
```

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 14.x | React framework (App Router) |
| React | 18.x | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 3.x | Utility-first styling |

## Categories

Food · Transportation · Entertainment · Shopping · Bills · Health · Other

## Notes

- All data is stored in your browser's **localStorage** — no server or database required
- The app ships with 18 realistic seed expenses so you can see it in action right away
- Charts are built with pure **SVG** — no chart library dependencies

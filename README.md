# ZorvynFi — Finance Dashboard

A production-style, scalable **finance dashboard UI** built as a Frontend Developer Intern assignment for **Zorvyn FinTech**. Features real-time insights, transaction management, role-based access control, and a modern responsive design.

![Dashboard Preview](./docs/dashboard-preview.png)

---

## 🚀 Features Implemented

### Core Features
- ✅ **Dashboard Overview** — Summary cards (balance, income, expenses) with month-over-month trend badges
- ✅ **Balance Trend Chart** — Interactive area chart showing income, expenses, and balance over 6 months
- ✅ **Spending Breakdown** — Donut chart with expense category distribution and percentage legend
- ✅ **Transactions Table** — Full-featured table with sortable columns (date, amount), type/category badges, and account info
- ✅ **Search & Filters** — Search by description, filter by type (income/expense), category, and month
- ✅ **Add/Edit Transactions** — Slide-in drawer form with validation, income/expense toggle, and category selection
- ✅ **Insights Panel** — Computed financial insights: top spending category, MoM expense change, savings rate, average transaction size

### Role-Based UI (RBAC)
- ✅ **Viewer Role** — Read-only view; no Add/Edit buttons visible
- ✅ **Admin Role** — Full CRUD; Add Transaction button, edit icons in table, form drawer access
- ✅ **Role Switcher** — Dropdown in top bar, always visible for evaluators

### Optional Enhancements
- ✅ **Dark Mode** — Full dark theme with toggle; persisted to localStorage
- ✅ **CSV Export** — Export filtered transactions as CSV file download
- ✅ **Data Persistence** — Role, transactions, and theme state persist across page refreshes via localStorage
- ✅ **Animations** — Staggered card entrance, drawer slide transitions, hover effects, shimmer skeletons
- ✅ **Responsive Design** — Mobile-first layout; sidebar collapses to drawer on mobile
- ✅ **Empty States** — Friendly messages when filters produce zero results

---

## 🛠 Tech Stack & Architectural Decisions

| Technology | Purpose | Why? |
|---|---|---|
| **Next.js 16** (App Router) | Framework | File-based routing, React Server Components, TypeScript first |
| **TypeScript** | Type safety | Production-grade code quality, better DX |
| **Tailwind CSS v4** | Styling | Utility-first, v4's `@theme` system for design tokens |
| **Zustand** | State management | Minimal boilerplate, great TS support, selector-based performance |
| **Recharts** | Charts | Composable API, responsive, good React integration |
| **Lucide React** | Icons | Tree-shakeable SVG icons, consistent design |

### Architecture Highlights

- **Feature-based folder structure**: `src/features/dashboard/`, `src/features/transactions/`, `src/features/roles/` — easy to extend
- **Memoized selectors** via `useMemo` in `useTransactions()` — filtered, sorted, and aggregated data recomputes only when dependencies change
- **Derived state pattern**: Summary and insights are computed from raw transactions, not stored separately
- **Component isolation**: UI primitives (`Card`, `Badge`, `Button`, `Select`, `Input`) in `src/components/ui/` for consistency
- **Layout shell**: `AppShell` + `Sidebar` + `TopBar` provide the persistent navigation frame

---

## 📊 Industry-Standard High-Throughput Patterns (Implemented)

This dashboard implements **4 production-grade patterns** commonly used in enterprise financial UIs:

### 1. Simulated WebSocket Streaming (`useLiveDataStream.ts`)

> **Pattern**: Streaming over polling — real-time data arrives via WebSocket instead of HTTP polling.

- **What**: Admin-only "Simulate Live Updates" button generates random transactions every second for 10 ticks
- **How**: Uses `setInterval` to simulate incoming WebSocket data + `requestAnimationFrame` to schedule state flushes
- **Why it matters**: In real trading dashboards, price ticks arrive at 100+ messages/second. This demonstrates the pattern of buffering + batched flush instead of individual state updates per message
- **Code**: `src/features/dashboard/hooks/useLiveDataStream.ts`, `src/features/dashboard/components/LiveStreamControl.tsx`

### 2. Virtualized Data Grid (`@tanstack/react-virtual`)

> **Pattern**: Only render rows visible in the viewport — critical for 10k+ row tables.

- **What**: `TransactionsTable` uses `useVirtualizer` with `overscan: 10` to pre-render rows above/below viewport
- **How**: Fixed header + absolute-positioned virtual rows with `transform: translateY()` for GPU-accelerated scrolling
- **Footer indicator**: Shows "Rendering X of Y rows (virtualized)" + `⚡ Virtual Scroll` badge
- **Performance**: Renders ~20 DOM nodes regardless of dataset size vs. 10,000+ nodes without virtualization
- **Code**: `src/features/transactions/components/TransactionsTable.tsx`

### 3. Batched Updates & Render Control

> **Pattern**: Collect incoming data in a buffer, flush atomically on `requestAnimationFrame`.

- **What**: `addBatchTransactions()` in Zustand store applies N transactions in a single state update
- **React.memo**: All heavy components (`SummaryCards`, `BalanceTrendChart`, `SpendingBreakdownChart`, `InsightsPanel`, `RecentTransactions`, `TransactionsTable`) are wrapped with `React.memo`
- **useCallback**: Sort toggle handlers in the table are memoized to prevent child re-renders
- **useMemo**: Filtered/sorted transactions, summary, and insights are memoized in `useTransactions()`
- **Code**: `src/store/index.ts` (`addBatchTransactions`), all dashboard component files

### 4. Scoped State Management (Zustand)

> **Pattern**: Keep bulk data local to grids/widgets; only UI flags go to global state.

- **What**: Zustand store holds role, filters, and dark mode globally; derived data (filtered transactions, summary, insights) is computed locally via `useTransactions()` hook
- **Why**: Avoids unnecessary re-renders — changing a filter only re-renders components that consume `useTransactions()`, not the entire tree
- **localStorage persistence**: Role, transactions, and theme are hydrated from localStorage on mount via `StoreProvider`
- **Code**: `src/store/index.ts`, `src/features/transactions/hooks/useTransactions.ts`

---

## 🏗 Setup Instructions

```bash
# Clone the repository
git clone <repo-url>
cd zorvyn-shryansh

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 👤 Role Simulation

The **Role Switcher** is in the top-right corner of the navigation bar (always visible).

| Feature | Viewer | Admin |
|---|:---:|:---:|
| View Dashboard | ✅ | ✅ |
| View Charts & Insights | ✅ | ✅ |
| Browse Transactions | ✅ | ✅ |
| Search & Filter | ✅ | ✅ |
| Export CSV | ✅ | ✅ |
| Add Transaction | ❌ | ✅ |
| Edit Transaction | ❌ | ✅ |
| Simulate Live Updates | ❌ | ✅ |

Switch between **Admin** and **Viewer** to see UI elements dynamically appear/disappear.

---

## 💡 Insights Logic

All insights are derived from raw transaction data in `useTransactions()`:

1. **Top Spending Category**: Groups expense transactions for the latest month by category, picks the one with the highest total
2. **Month-over-Month Expense Change**: `((current - previous) / previous) × 100` — shows percentage increase/decrease
3. **Savings Rate**: `((income - expenses) / income) × 100` for the latest month — rated as "Excellent" (>30%), "Good" (>10%), or "Low"
4. **Average Transaction Size**: Total amount of all transactions in the latest month divided by the count

Empty state is shown when there are fewer than 2 months of data.

---

## 🗂 Project Structure

```
app/
  layout.tsx              # Root layout (fonts, providers, shell)
  page.tsx                # Dashboard page
  globals.css             # Design system (Tailwind v4 @theme)
  transactions/
    page.tsx              # Transactions page
src/
  components/
    layout/               # AppShell, Sidebar, TopBar
    ui/                   # Card, Badge, Button, Select, Input, EmptyState, Skeleton
  features/
    dashboard/
      components/         # SummaryCards, Charts, InsightsPanel, RecentTransactions,
                          # LiveStreamControl
      hooks/              # useLiveDataStream (RAF-batched simulation)
    transactions/
      components/         # TransactionsTable (virtualized), TransactionsFilters,
                          # TransactionFormDrawer
      hooks/              # useTransactions (memoized selectors)
    roles/components/     # RoleSwitcher
  lib/
    types.ts              # TypeScript interfaces
    mockData.ts           # Mock data + helpers
    rbac.ts               # Role definitions
  store/
    index.ts              # Zustand store (addBatchTransactions for RAF batching)
    provider.tsx          # Store hydration provider
```

---

## 🔮 Future Work

For a real production system, I would add:

- **Authentication**: NextAuth.js with JWT tokens and real user roles from a database
- **Real WebSockets**: Replace simulated stream with actual WebSocket connection to a live data feed
- **API Layer**: TanStack Query for server state management with caching/revalidation
- **Testing**: Jest + React Testing Library for unit tests; Playwright for E2E
- **Error Boundaries**: Graceful error handling with retry mechanisms
- **Accessibility Audit**: Full WCAG 2.1 compliance with keyboard navigation and screen reader support
- **Budgets & Goals**: New feature modules leveraging the existing modular architecture

---

## 📄 License

Built by **Shryansh Chaudhary** for the Zorvyn FinTech Frontend Developer Intern assignment.

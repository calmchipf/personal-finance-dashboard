# Personal Finance Dashboard

A React SPA for viewing monthly financial activity, managing transactions and setting a spending budget. Uses synthetic data and a local asynchronous mock API.

## Run

Requires Node.js compatible with the installed Vite version and npm.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Run `npm run build` to create a production build.

## Features

- Dashboard: monthly income, expenses, balance, category spending and budget usage.
- Transactions: add, delete and filter by month and type.
- Settings: monthly budget and theme, saved in localStorage.

Transactions are in memory. Refresh or successful mock API reload restores the seed data. The error simulation button demonstrates a failed request and retry.

## Architecture

```mermaid
flowchart TD
  App --> SP[Settings Provider]
  SP --> TP[Transaction Provider]
  TP --> Layout
  Layout --> DC[Dashboard Container]
  Layout --> TC[Transactions Container]
  Layout --> SC[Settings Container]
  DC --> DV[Dashboard View]
  TC --> TV[Transactions View]
  SC --> SV[Settings View]
  DC -. reads .-> TP
  TC -. reads and updates .-> TP
  SC -. reads and updates .-> SP
  Layout -. reads .-> SP
  TP --> API[Mock API]
  SP --> LS[localStorage]
  DC --> F[Finance utilities]
```

## Structure

- `src/features/`: dashboard, transactions and settings containers and views.
- `src/context/`: shared transaction and settings state.
- `src/services/`: mock data retrieval.
- `src/shared/`: calculations, formatting and loading/error UI.
- `src/App.jsx`: providers and navigation.
- `src/index.css`: basic styles.

No real financial accounts, authentication, ML or backend are included.

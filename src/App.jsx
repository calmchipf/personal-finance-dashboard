import { useState } from 'react';
import { TransactionProvider } from './context/TransactionContext';
import Transactions from './features/transactions/Transactions';
export default function App() {
  const [page, setPage] = useState('Dashboard');
  return <TransactionProvider><main><h1>Personal Finance</h1><nav>{['Dashboard','Transactions','Settings'].map(name => <button key={name} onClick={() => setPage(name)}>{name}</button>)}</nav>{page === 'Dashboard' ? <h2>Dashboard</h2> : page === 'Transactions' ? <Transactions /> : <h2>Settings</h2>}</main></TransactionProvider>;
}

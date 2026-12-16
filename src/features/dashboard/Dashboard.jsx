import { useState } from 'react';
import { useTransactions } from '../../context/TransactionContext';
import { month, summarize } from '../../shared/finance';
import LoadState from '../../shared/LoadState';
import DashboardView from './DashboardView';
export default function Dashboard({ budget = 250000 }) {
  const { rows, status, error, load } = useTransactions();
  const [selectedMonth, setMonth] = useState(month);
  return <LoadState status={status} error={error} onRetry={load}><DashboardView summary={summarize(rows, selectedMonth)} budget={budget} selectedMonth={selectedMonth} setMonth={setMonth} /></LoadState>;
}
import { useState } from 'react';
import { useTransactions } from '../../context/TransactionContext';
import { month } from '../../shared/finance';
import LoadState from '../../shared/LoadState';
import TransactionsView from './TransactionsView';
export default function Transactions() {
  const { rows, status, error, load, add, remove } = useTransactions();
  const [filter, setFilter] = useState('all');
  const [selectedMonth, setMonth] = useState(month);
  const visible = rows.filter(t => t.date.startsWith(selectedMonth) && (filter === 'all' || t.type === filter));
  return <LoadState status={status} error={error} onRetry={load}><TransactionsView rows={visible} filter={filter} setFilter={setFilter} selectedMonth={selectedMonth} setMonth={setMonth} onAdd={add} onDelete={remove} onFail={() => load(true)} /></LoadState>;
}
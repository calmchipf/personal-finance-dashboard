import { useState } from 'react';
import { categories, money } from '../../shared/finance';
export default function TransactionsView({ rows, filter, setFilter, selectedMonth, setMonth, onAdd, onDelete, onFail }) {
  const [type, setType] = useState('expense');
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = data.get('title').trim();
    const amount = Number(data.get('amount'));
    if (!title || !Number.isSafeInteger(amount) || amount <= 0) return;
    onAdd({ title, amount, type, category: type === 'income' ? 'Income' : data.get('category'), date: data.get('date') });
    form.reset(); setType('expense');
  }
  return <section><h2>Transactions</h2><form onSubmit={submit}>
    <label>Description <input name="title" required /></label>
    <label>Amount (KZT) <input name="amount" type="number" min="1" step="1" required /></label>
    <label>Type <select value={type} onChange={e => setType(e.target.value)}><option value="expense">Expense</option><option value="income">Income</option></select></label>
    {type === 'expense' && <label>Category <select name="category">{categories.map(c => <option key={c}>{c}</option>)}</select></label>}
    <label>Date <input name="date" type="date" defaultValue={selectedMonth+'-01'} required /></label><button>Add transaction</button>
  </form><div className="controls"><label>Month <input type="month" value={selectedMonth} onChange={e => setMonth(e.target.value)} /></label><label>Filter <select value={filter} onChange={e => setFilter(e.target.value)}><option value="all">All</option><option value="income">Income</option><option value="expense">Expenses</option></select></label></div>
  <table><thead><tr>{['Date','Description','Category','Amount','Action'].map(h => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map(t => <tr key={t.id}><td>{t.date}</td><td>{t.title}</td><td>{t.category}</td><td>{t.type === 'expense' ? '-' : '+'}{money(t.amount)}</td><td><button onClick={() => onDelete(t.id)}>Delete</button></td></tr>)}</tbody></table>{!rows.length && <p>No transactions found.</p>}
  <p><button onClick={onFail}>Simulate API error (resets demo data on retry)</button></p></section>;
}


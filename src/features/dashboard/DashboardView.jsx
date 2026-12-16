import { money } from '../../shared/finance';
export default function DashboardView({ summary, budget, selectedMonth, setMonth }) {
  const { income, spending, balance, categories } = summary;
  const percent = Math.round(spending / budget * 100);
  return <section><h2>Dashboard</h2><label>Month <input type="month" value={selectedMonth} onChange={e => setMonth(e.target.value)} /></label>
    <div className="stats">{[['Income',income],['Expenses',spending],['Balance',balance]].map(([name,value]) => <div key={name}><h3>{name}</h3><p>{money(value)}</p></div>)}</div>
    <h3>Monthly budget</h3><p>{money(spending)} / {money(budget)} ({percent}%)</p><progress value={Math.min(spending,budget)} max={budget} />{spending > budget && <p>Budget exceeded by {money(spending-budget)}</p>}
    <h3>Expenses by category</h3>{categories.map(c => <div key={c.name}><p>{c.name}: {money(c.amount)}</p><progress aria-label={c.name} value={c.amount} max={spending || 1} /></div>)}
  </section>;
}
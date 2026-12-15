export const categories = ['Housing', 'Food', 'Transport', 'Shopping', 'Other'];
export const month = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`; };
export const money = value => new Intl.NumberFormat('en-KZ', { style: 'currency', currency: 'KZT', maximumFractionDigits: 0 }).format(value);
export function summarize(transactions, selectedMonth) {
  const rows = transactions.filter(t => t.date.startsWith(selectedMonth));
  const income = rows.filter(t => t.type === 'income').reduce((sum,t) => sum+t.amount,0);
  const expenses = rows.filter(t => t.type === 'expense');
  const spending = expenses.reduce((sum,t) => sum+t.amount,0);
  return { income, spending, balance: income-spending, categories: categories.map(name => ({ name, amount: expenses.filter(t => t.category === name).reduce((sum,t) => sum+t.amount,0) })) };
}


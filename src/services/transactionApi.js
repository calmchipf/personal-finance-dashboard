import { month } from '../shared/finance';
export async function getTransactions(fail = false) {
  await new Promise(resolve => setTimeout(resolve, 700));
  if (fail) throw new Error('Mock API request failed');
  const m = month();
  return [
    { id: '1', title: 'Salary', type: 'income', category: 'Income', amount: 350000, date: m+'-01' },
    { id: '2', title: 'Rent', type: 'expense', category: 'Housing', amount: 90000, date: m+'-02' },
    { id: '3', title: 'Groceries', type: 'expense', category: 'Food', amount: 45000, date: m+'-03' },
    { id: '4', title: 'Transport', type: 'expense', category: 'Transport', amount: 25000, date: m+'-04' },
    { id: '5', title: 'Clothes', type: 'expense', category: 'Shopping', amount: 15000, date: m+'-05' },
    { id: '6', title: 'Other expenses', type: 'expense', category: 'Other', amount: 10000, date: m+'-06' }
  ];
}

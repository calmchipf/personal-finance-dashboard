import { useState } from 'react';
export default function App() {
  const [page, setPage] = useState('Dashboard');
  return <main><h1>Personal Finance</h1><nav>{['Dashboard', 'Transactions', 'Settings'].map(name => <button key={name} onClick={() => setPage(name)}>{name}</button>)}</nav><h2>{page}</h2></main>;
}
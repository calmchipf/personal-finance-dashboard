import { useState } from 'react';
export default function SettingsView({ budget, theme, onSave, storageError }) {
  const [saved, setSaved] = useState(false);
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = Number(data.get('budget'));
    if (!Number.isSafeInteger(value) || value <= 0) return;
    onSave({ budget: value, theme: data.get('theme') }); setSaved(true);
  }
  return <section><h2>Settings</h2><form onSubmit={submit} onChange={() => setSaved(false)}><label>Monthly budget (KZT) <input name="budget" type="number" min="1" step="1" defaultValue={budget} required /></label><label>Theme <select name="theme" defaultValue={theme}><option value="light">Light</option><option value="dark">Dark</option></select></label><button>Save settings</button></form>{saved && <p role="status">Settings applied.</p>}{storageError && <p role="alert">Settings could not be saved to browser storage.</p>}</section>;
}
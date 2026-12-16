import { createContext, useContext, useEffect, useState } from 'react';
const SettingsContext = createContext(null);
function initialSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem('finance-settings'));
    if (saved && Number.isSafeInteger(saved.budget) && saved.budget > 0 && ['light','dark'].includes(saved.theme)) return saved;
  } catch { /* use defaults */ }
  return { budget: 250000, theme: 'light' };
}
export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(initialSettings);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try { localStorage.setItem('finance-settings', JSON.stringify(settings)); setStorageError(false); }
    catch { setStorageError(true); }
  }, [settings]);
  return <SettingsContext.Provider value={{ ...settings, setSettings, storageError }}>{children}</SettingsContext.Provider>;
}
export function useSettings() { return useContext(SettingsContext); }

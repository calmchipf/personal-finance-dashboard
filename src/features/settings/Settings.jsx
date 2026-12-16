import { useSettings } from '../../context/SettingsContext';
import SettingsView from './SettingsView';
export default function Settings() {
  const { budget, theme, setSettings, storageError } = useSettings();
  return <SettingsView budget={budget} theme={theme} onSave={setSettings} storageError={storageError} />;
}
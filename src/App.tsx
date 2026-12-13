import { useState } from "react";
import "./App.scss";
import Configurator from "./Components/Configurator";
import { FileConfigEntry } from "./DataTypes/ConfigEntries";
import loadedConfigsData from "./loadedConfigs.json";

const cloneDefaultConfigs = (): FileConfigEntry[] =>
  structuredClone(loadedConfigsData) as FileConfigEntry[];

export default function App() {
  const [reloadToken, setReloadToken] = useState(0);
  const [loadedConfigs, setLoadedConfigs] = useState<FileConfigEntry[]>(cloneDefaultConfigs);

  const handleReload = () => {
    setLoadedConfigs(cloneDefaultConfigs());
    setReloadToken((token) => token + 1);
  };

  return (
    <Configurator
      key={reloadToken}
      setLoadedConfigs={setLoadedConfigs}
      loadedConfigs={loadedConfigs}
      onReload={handleReload}
    />
  );
}

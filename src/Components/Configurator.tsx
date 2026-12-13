import { v4 as uuid } from "uuid";
import { useState } from "react";
import { ConfigEntry, FileConfigEntry } from "../DataTypes/ConfigEntries";
import { CONFIG_TYPES, PLEASE_FILL_VALUE } from "../DataTypes/Constants";
import { ApplicationBar } from "./ApplicationBar";
import { ActionBar } from "./ActionBar";
import { ConfigBar } from "./ConfigBar";
import { LogoutPage } from "./LogoutPage";
import ConfigFileSelector from "./ConfigFileSelector";
import SearchBar from "./SearchBar";
import Entries from "./Entries";
import FileSaver from "file-saver";
import { produce } from "immer";
import { stringContains } from "../stringContains";

interface ConfiguratorProps {
  loadedConfigs: FileConfigEntry[];
  setLoadedConfigs: (entries: FileConfigEntry[]) => void;
  onReload: () => void;
}

const withKeys = (configs: ConfigEntry[]): ConfigEntry[] =>
  configs.map((entry) => ({ ...entry, key: entry.key || uuid() }));

export default function Configurator(props: ConfiguratorProps) {
  const initialFile = props.loadedConfigs[0];
  const [typeHidden, setTypeHidden] = useState(false);
  const [configFileName, setConfigFileName] = useState(() => initialFile?.fileName ?? "");
  const [dataOfCurrentConfig, setDataOfCurrentConfig] = useState<ConfigEntry[]>(() =>
    initialFile ? withKeys(initialFile.configs) : [],
  );
  const [loggedOut, setLoggedOut] = useState(false);
  const [filterText, setFilterText] = useState("");

  const applyFilter = (data: ConfigEntry[], filterValue: string) =>
    filterValue ? data.filter((entry) => stringContains(entry.config, filterValue)) : data;

  const filteredData = applyFilter(dataOfCurrentConfig, filterText);

  const syncLoadedConfigs = (fileName: string, configs: ConfigEntry[]) => {
    props.setLoadedConfigs(
      produce(props.loadedConfigs, (draft) => {
        const index = draft.findIndex((entry) => entry.fileName === fileName);
        if (index >= 0) {
          draft[index].configs = configs;
        }
      }),
    );
  };

  const updateCurrentConfig = (nextData: ConfigEntry[]) => {
    setDataOfCurrentConfig(nextData);
    syncLoadedConfigs(configFileName, nextData);
  };

  const handleUploadedConfigs = (uploadedConfigs: FileConfigEntry[]) => {
    const normalized = uploadedConfigs.map((file) => ({
      ...file,
      configs: withKeys(file.configs),
    }));
    const firstFile = normalized[0];
    props.setLoadedConfigs(normalized);
    setTypeHidden(false);
    setConfigFileName(firstFile?.fileName ?? "");
    setDataOfCurrentConfig(firstFile?.configs ?? []);
    setFilterText("");
  };

  const filterConfigs = (filterValue: string) => {
    setFilterText(filterValue);
  };

  const addEntry = () => {
    const newData = produce(dataOfCurrentConfig, (draft) => {
      draft.push({
        config: filterText,
        type: CONFIG_TYPES.STRING,
        key: uuid(),
        value: "",
      });
    });

    setDataOfCurrentConfig(newData);
    setFilterText("");
    syncLoadedConfigs(configFileName, newData);
  };

  const removeEntry = (key: string) => {
    const data = dataOfCurrentConfig.filter((entry) => entry.key !== key);
    updateCurrentConfig(data);
  };

  const updateEntry = (key: string, patch: Partial<Pick<ConfigEntry, "type" | "value" | "config">>) => {
    const nextData = dataOfCurrentConfig.map((entry) =>
      entry.key === key ? { ...entry, ...patch } : entry,
    );
    updateCurrentConfig(nextData);
  };

  const save = () => {
    const blob = new Blob([JSON.stringify(props.loadedConfigs)], {
      type: "application/json",
    });
    FileSaver.saveAs(blob, "config.json", { autoBom: false });
  };

  const logout = () => {
    setLoggedOut(!loggedOut);
  };

  const setConfigFileChanged = (value: string): void => {
    setConfigFileName(value);
    const selectedFile = props.loadedConfigs.find((config) => config.fileName === value);
    const configs = selectedFile ? withKeys(selectedFile.configs) : [];
    setDataOfCurrentConfig(configs);
    setFilterText("");
  };

  const filesWithPleaseFillValue = props.loadedConfigs
    .filter((file) => file.configs.some((entry) => entry.value === PLEASE_FILL_VALUE))
    .map((file) => file.fileName);

  return (
    <div className="App">
      <ApplicationBar loggedOut={loggedOut} logout={logout} />
      <ActionBar
        loggedOut={loggedOut}
        addEntry={addEntry}
        save={save}
        typeHidden={typeHidden}
        setTypeHidden={setTypeHidden}
        setLoadedConfigs={handleUploadedConfigs}
        onReload={props.onReload}
      />
      <ConfigBar configFiles={props.loadedConfigs.map((c) => c.fileName)} configFileChanged={setConfigFileChanged} />
      {loggedOut && <LogoutPage />}
      <header className="App-header" hidden={loggedOut}>
        <ConfigFileSelector
          configFiles={props.loadedConfigs.map((c) => c.fileName)}
          configFileName={configFileName}
          configFileChanged={setConfigFileChanged}
          filesWithPleaseFillValue={filesWithPleaseFillValue}
        />
        <SearchBar filterConfigs={filterConfigs} filterText={filterText} addEntry={addEntry} />
        <table>
          <Entries
            filteredData={filteredData}
            updateEntry={updateEntry}
            removeEntry={removeEntry}
            typeHidden={typeHidden}
          />
        </table>
      </header>
    </div>
  );
}

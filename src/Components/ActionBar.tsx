import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRedoAlt, faSave, faPlusSquare, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import UploadConfigFile from "./UploadConfigFile";
import { FileConfigEntry } from "../DataTypes/ConfigEntries";

interface ActionBarProps {
  save: () => void;
  addEntry: () => void;
  loggedOut: boolean;
  setTypeHidden: (value: boolean) => void;
  typeHidden: boolean;
  setLoadedConfigs: (content: FileConfigEntry[]) => void;
  onReload: () => void;
}

export function ActionBar(props: ActionBarProps) {
  const toggleHidden = () => props.setTypeHidden(!props.typeHidden);
  return (
    <div className="ActionBar">
      Configurator
      <span id="refreshButton" title="Neu laden" onClick={props.onReload} hidden={props.loggedOut}>
        <FontAwesomeIcon icon={faRedoAlt} size="lg" />
      </span>
      <span id="saveButton" title="Speichern" onClick={props.save} hidden={props.loggedOut}>
        <FontAwesomeIcon icon={faSave} size="lg" />
      </span>
      <UploadConfigFile setLoadedConfigs={props.setLoadedConfigs} loggedOut={props.loggedOut} />
      <span id="addButton" title="Hinzufügen" onClick={props.addEntry} hidden={props.loggedOut}>
        <FontAwesomeIcon icon={faPlusSquare} size="lg" />
      </span>
      <span id="hideButton" title="Typ ausblenden" onClick={toggleHidden} hidden={props.loggedOut}>
        <FontAwesomeIcon icon={faEyeSlash} size="lg" className={props.typeHidden ? "hidden" : ""} />
      </span>
    </div>
  );
}

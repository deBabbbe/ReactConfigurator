import type { ReactElement } from "react";
import BoolSelector from "./BoolSelector";
import { faFileWord, faQuestion, faClock } from "@fortawesome/free-solid-svg-icons";
import { CONFIG_TYPES } from "../../DataTypes/Constants";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ConfigEntry } from "../../DataTypes/ConfigEntries";

function getDate(): string {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

interface EntryContentResult {
  valueTag: ReactElement;
  icon: ReactElement;
}

export function getContentDependingOnType(
  entry: ConfigEntry,
  typeHidden: boolean,
  setValue: (value: string) => void,
): EntryContentResult {
  const { type, value } = entry;
  if (type === CONFIG_TYPES.BOOL && !typeHidden) {
    return {
      valueTag: <BoolSelector value={value} setValue={setValue} />,
      icon: <FontAwesomeIcon icon={faQuestion} />,
    };
  }
  if (type === CONFIG_TYPES.DATETIME && !typeHidden) {
    return {
      valueTag: (
        <input type="datetime-local" onChange={(e) => setValue(e.target.value)} value={value ? value : getDate()} />
      ),
      icon: <FontAwesomeIcon icon={faClock} />,
    };
  }
  return {
    valueTag: (
      <input placeholder="Please fill value" onChange={(e) => setValue(e.target.value)} value={value ? value : ""} />
    ),
    icon: <FontAwesomeIcon icon={faFileWord} />,
  };
}

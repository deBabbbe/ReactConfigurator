import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBan } from "@fortawesome/free-solid-svg-icons";
import { ConfigTypeSelector } from "./Helper/ConfigTypeSelector";
import { getContentDependingOnType } from "./Helper/EntryHelper";
import { ConfigEntry } from "../DataTypes/ConfigEntries";
import { PLEASE_FILL_VALUE } from "../DataTypes/Constants";

interface EntryProps {
  setType: (type: string) => void;
  setValue: (value: string) => void;
  setKey: (key: string) => void;
  removeEntry: (key: string) => void;
  entry: ConfigEntry;
  typeHidden: boolean;
}

export default function Entry(props: EntryProps) {
  const [selectTypeOpen, setSelectTypeOpen] = useState(false);
  const { valueTag, icon } = getContentDependingOnType(props.entry, props.typeHidden, props.setValue);
  const toggleSelectTypeOpen = () => setSelectTypeOpen(!selectTypeOpen);
  const configTypeChanged = (value: string) => {
    toggleSelectTypeOpen();
    props.setType(value);
  };
  const removeEntry = () => {
    props.removeEntry(props.entry.key);
  };

  return (
    <tr className={props.entry.value === PLEASE_FILL_VALUE ? "fill_value" : undefined}>
      <td>
        <input value={props.entry.config} onChange={(e) => props.setKey(e.target.value)} />
      </td>
      {!props.typeHidden ? (
        selectTypeOpen ? (
          <td className="table-type-selector">
            <ConfigTypeSelector type={props.entry.type} onSelect={configTypeChanged} />
          </td>
        ) : (
          <td className="table-type" title={props.entry.type} onClick={toggleSelectTypeOpen}>
            {icon}
          </td>
        )
      ) : null}
      <td className="entryTag">{valueTag}</td>
      <td className="remove-button-table">
        <span className="removeButton" title="Löschen" onClick={removeEntry}>
          <FontAwesomeIcon icon={faBan} />
        </span>
      </td>
    </tr>
  );
}

import { CONFIG_TYPES } from "../../DataTypes/Constants";

interface ConfigTypeSelectorProps {
  onSelect: (value: string) => void;
  type: string;
}

export function ConfigTypeSelector(props: ConfigTypeSelectorProps) {
  const types = ["", CONFIG_TYPES.BOOL, CONFIG_TYPES.DATETIME, CONFIG_TYPES.STRING];
  return (
    <select id="configType" value={props.type} onChange={(event) => props.onSelect(event.target.value)}>
      {types.map((type) => (
        <option key={type || "empty"} value={type}>
          {type}
        </option>
      ))}
    </select>
  );
}

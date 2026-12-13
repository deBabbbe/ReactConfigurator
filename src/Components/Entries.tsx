import Entry from "./Entry";
import { ConfigEntry } from "../DataTypes/ConfigEntries";

interface EntriesProps {
  filteredData: ConfigEntry[];
  updateEntry: (key: string, patch: Partial<Pick<ConfigEntry, "type" | "value" | "config">>) => void;
  removeEntry: (key: string) => void;
  typeHidden: boolean;
}

export default function Entries(props: EntriesProps) {
  return (
    <tbody>
      {props.filteredData.map((entry) => (
        <Entry
          key={entry.key}
          typeHidden={props.typeHidden}
          entry={entry}
          setType={(type) => props.updateEntry(entry.key, { type })}
          setValue={(value) => props.updateEntry(entry.key, { value })}
          setKey={(config) => props.updateEntry(entry.key, { config })}
          removeEntry={props.removeEntry}
        />
      ))}
    </tbody>
  );
}

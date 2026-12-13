import type { ChangeEvent, KeyboardEvent } from "react";

interface SearchBarProps {
  filterConfigs: (filter: string) => void;
  filterText: string;
  addEntry: () => void;
}

export default function SearchBar(props: SearchBarProps) {
  const changeFilter = (event: ChangeEvent<HTMLInputElement>) => {
    props.filterConfigs(event.target.value);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Enter" && props.filterText !== "") {
      props.addEntry();
    }
  };

  return (
    <div id="searchBar">
      <input
        aria-label="Filter configs"
        value={props.filterText}
        onChange={changeFilter}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
}

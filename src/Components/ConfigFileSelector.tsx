import { faExclamationTriangle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Select, { components, type OptionProps } from "react-select";

interface ConfigFileOption {
  value: string;
  label: string;
}

interface ConfigFileSelectorProps {
  configFiles: string[];
  configFileName: string;
  configFileChanged: (value: string) => void;
  filesWithPleaseFillValue: string[];
}

export default function ConfigFileSelector(props: ConfigFileSelectorProps) {
  const IconOption = (optionProps: OptionProps<ConfigFileOption, false>) => (
    <components.Option {...optionProps}>
      {props.filesWithPleaseFillValue.includes(optionProps.data.label) ? (
        <FontAwesomeIcon id="configFileEntry" icon={faExclamationTriangle} size="lg" />
      ) : null}
      {optionProps.data.label}
    </components.Option>
  );

  const options = props.configFiles.map((file) => ({ value: file, label: file }));

  return (
    <Select<ConfigFileOption, false>
      id="configFile"
      value={options.find((option) => option.value === props.configFileName) ?? null}
      onChange={(change) => props.configFileChanged(change?.value ?? "")}
      options={options}
      components={{ Option: IconOption }}
    />
  );
}

import { faFolderOpen } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRef } from "react";
import { FileConfigEntry } from "../DataTypes/ConfigEntries";

export interface UploadConfigFileProps {
  setLoadedConfigs: (entries: FileConfigEntry[]) => void;
  loggedOut: boolean;
}

export default function UploadConfigFile(props: UploadConfigFileProps) {
  const inputFile = useRef<HTMLInputElement>(null);

  const openDialog = () => {
    inputFile.current?.click();
  };

  return (
    <>
      <input
        type="file"
        id="file"
        ref={inputFile}
        style={{ display: "none" }}
        accept=".json"
        multiple={false}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) {
            return;
          }
          void file.text().then((content) => {
            props.setLoadedConfigs(JSON.parse(content) as FileConfigEntry[]);
          });
          e.target.value = "";
        }}
      />
      <span id="uploadButton" hidden={props.loggedOut}>
        <FontAwesomeIcon icon={faFolderOpen} onClick={openDialog} size="lg" />
      </span>
    </>
  );
}

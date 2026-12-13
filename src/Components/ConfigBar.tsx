import React from "react";
import WebConfigIcon from "../icons/Web.svg?react";
import WhatsAppIcon from "../icons/WhatsApp.svg?react";
import EmailIcon from "../icons/Email.svg?react";
import SmoopeIcon from "../icons/Smoope.svg?react";
import SkypeIcon from "../icons/Skype.svg?react";
import SmartMessengerIcon from "../icons/SmartMessenger.svg?react";
import { v4 as uuid } from "uuid";

const getIcon = (name: string): any => {
  if (name.contains("web")) return WebConfigIcon;
  else if (name.contains("Email")) return EmailIcon;
  else if (name.contains("Smoope")) return SmoopeIcon;
  else if (name.contains("Skype")) return SkypeIcon;
  else if (name.contains("SmartMessenger")) return SmartMessengerIcon;
  else return WhatsAppIcon;
};

function getIconForName(name: string, configFileChanged: (value: string) => void) {
  const Icon = getIcon(name);
  return (
    <span title={name} key={uuid()}>
      <Icon className="configBarIcon" width="40px" height="40px" onClick={() => configFileChanged(name)} />
    </span>
  );
}

interface ConfigBarProps {
  configFiles: string[];
  configFileChanged: (value: string) => void;
}

export function ConfigBar(props: ConfigBarProps) {
  return (
    <div className="ConfigBar">
      <div>
        {props.configFiles.map((config) => {
          return getIconForName(config, props.configFileChanged);
        })}
      </div>
      <div className="ConfigBarFiller"></div>
    </div>
  );
}

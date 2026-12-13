import type { ComponentType, SVGProps } from "react";
import WebConfigIcon from "../icons/Web.svg?react";
import WhatsAppIcon from "../icons/WhatsApp.svg?react";
import EmailIcon from "../icons/Email.svg?react";
import SmoopeIcon from "../icons/Smoope.svg?react";
import SkypeIcon from "../icons/Skype.svg?react";
import SmartMessengerIcon from "../icons/SmartMessenger.svg?react";
import { stringContains } from "../stringContains";

type SvgIcon = ComponentType<SVGProps<SVGSVGElement>>;

const getIcon = (name: string): SvgIcon => {
  if (stringContains(name, "web")) return WebConfigIcon;
  if (stringContains(name, "Email")) return EmailIcon;
  if (stringContains(name, "Smoope")) return SmoopeIcon;
  if (stringContains(name, "Skype")) return SkypeIcon;
  if (stringContains(name, "SmartMessenger")) return SmartMessengerIcon;
  return WhatsAppIcon;
};

interface ConfigBarProps {
  configFiles: string[];
  configFileChanged: (value: string) => void;
}

export function ConfigBar(props: ConfigBarProps) {
  return (
    <div className="ConfigBar">
      <div>
        {props.configFiles.map((config) => {
          const Icon = getIcon(config);
          return (
            <span title={config} key={config}>
              <Icon className="configBarIcon" width="40px" height="40px" onClick={() => props.configFileChanged(config)} />
            </span>
          );
        })}
      </div>
      <div className="ConfigBarFiller" />
    </div>
  );
}

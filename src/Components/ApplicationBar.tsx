import LogoSvg from "../icons/Logo.svg?react";
import packageJson from "../../package.json";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExclamationTriangle, faInfoCircle, faPowerOff, faQuestionCircle, faUser } from "@fortawesome/free-solid-svg-icons";
import { useWindowWidth } from "@react-hook/window-size";

interface ApplicationBarProps {
  logout: () => void;
  loggedOut: boolean;
}

export function ApplicationBar(props: ApplicationBarProps) {
  const userName = props.loggedOut ? "-" : "Ritter, Claudia";
  const showVersion = useWindowWidth() > 430;

  return (
    <div className="ApplicationBar">
      <LogoSvg width="60px" height="20px" />
      <span id="userIcon">
        <FontAwesomeIcon icon={faUser} size="lg" />
      </span>
      <p id="userName">{userName}</p>
      <span className="applicationBarDefaultIcon" title="Hilfe">
        <FontAwesomeIcon icon={faQuestionCircle} size="lg" />
      </span>
      <span className="applicationBarDefaultIcon" title="Warnungen">
        <FontAwesomeIcon icon={faExclamationTriangle} size="lg" />
      </span>
      <span className="applicationBarDefaultIcon" title="Informationen">
        <FontAwesomeIcon icon={faInfoCircle} size="lg" />
      </span>
      {showVersion ? <span id="applicationBarVersion">{packageJson.version}</span> : null}
      <span className="applicationBarDefaultIcon" title="Ausloggen" onClick={props.logout}>
        <FontAwesomeIcon icon={faPowerOff} size="lg" />
      </span>
    </div>
  );
}

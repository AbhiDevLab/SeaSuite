import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShip } from "@fortawesome/free-solid-svg-icons";
import type { SizeProp } from "@fortawesome/fontawesome-svg-core";

type FAShipIconProps = {
  className?: string;
  size?: SizeProp;
};

export function FAShipIcon({ className = "", size = "2x" }: FAShipIconProps) {
  return <FontAwesomeIcon icon={faShip} className={className} size={size} />;
}

export default FAShipIcon;

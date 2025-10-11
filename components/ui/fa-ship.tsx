import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShip } from "@fortawesome/free-solid-svg-icons";

export function FAShipIcon({ className = "", size = "2x" }) {
  return (
    <FontAwesomeIcon icon={faShip} className={className} size={size} />
  );
}
export default FAShipIcon;

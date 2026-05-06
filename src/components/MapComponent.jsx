import mapLine from "../../media/map_moscow.png";
import locationIcon from "../../media/_Location.svg";
import { pickupLocations } from "../data/siteData";

export function MapComponent() {
  return (
    <div className="map-box">
      <img src={mapLine} alt="Карта пунктов выдачи" />
      <div className="map-list">
        {pickupLocations.map((item) => (
          <p key={item}>
            <img src={locationIcon} alt="" />
            <span>{item}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

import mapLine from "../../media/Moskwa_Metro_Line_D3.svg";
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

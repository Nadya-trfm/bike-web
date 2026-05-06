import { useState, useCallback } from "react";
import { pickupLocations } from "../data/siteData";
import "../styles/PickupLocationsSection.css";

import mapImage from "../../media/map_moscow.png";

/* ---------- PickupPointCard ---------- */
function PickupPointCard({ location, isActive, onSelect }) {
  return (
    <article
      className={`pickup-card${isActive ? " pickup-card--active" : ""}`}
      onClick={() => onSelect(location.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onSelect(location.id)}
    >
      <div className="pickup-card__top">
        <div
          className="pickup-card__marker"
          style={{ background: location.metroColor }}
          aria-hidden="true"
        >
          {location.station[0]}
        </div>
        <div className="pickup-card__info">
          <h3 className="pickup-card__station">{location.station}</h3>
          <p className="pickup-card__address">{location.address}</p>
        </div>
      </div>

      <div className="pickup-card__services">
        {location.services.split(", ").map((service) => (
          <span key={service} className="pickup-card__service-tag">
            {service}
          </span>
        ))}
      </div>

      <p className="pickup-card__hours">
        <strong>Время работы:</strong> {location.hours}
      </p>
    </article>
  );
}

/* ---------- PickupList ---------- */
function PickupList({ locations, activeId, onSelect }) {
  return (
    <div className="pickup-list">
      {locations.map((loc) => (
        <PickupPointCard
          key={loc.id}
          location={loc}
          isActive={loc.id === activeId}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

/* ---------- MapView ---------- */
function MapView({ locations, activeId, onSelect }) {
  /* Map positions are scaled to the SVG map background.
     These percentages approximate real relative positions on
     the Moscow metro map style image. */
  const markerPositions = {
    paveletskaya: { top: "65%", left: "48%" },
    otradnoe: { top: "22%", left: "52%" },
    aviamotornaya: { top: "55%", left: "62%" },
  };

  return (
    <div className="pickup-map">
      <div className="pickup-map__inner">
        <img
          src={mapImage}
          alt="Схема метро Москвы с пунктами выдачи"
          className={`pickup-map__image${
            activeId ? " pickup-map__image--fade" : ""
          }`}
        />

        <div className="pickup-map__markers">
          {locations.map((loc) => {
            const pos = markerPositions[loc.id] || { top: "50%", left: "50%" };
            const isActive = loc.id === activeId;

            return (
              <div
                key={loc.id}
                className={`pickup-map__marker${
                  isActive ? " pickup-map__marker--active" : ""
                }`}
                style={{ top: pos.top, left: pos.left }}
                onClick={() => onSelect(loc.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && onSelect(loc.id)}
              >
                <div
                  className="pickup-map__marker-dot"
                  style={{ background: loc.metroColor }}
                />
                <span className="pickup-map__marker-label">{loc.station}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pickup-map__legend">
        {locations.map((loc) => (
          <div key={loc.id} className="pickup-map__legend-item">
            <div
              className="pickup-map__legend-dot"
              style={{ background: loc.metroColor }}
            />
            <span>{loc.station}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- PickupLocationsSection (root) ---------- */
export function PickupLocationsSection() {
  const [activeId, setActiveId] = useState(null);

  const handleSelect = useCallback((id) => {
    setActiveId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <section id="pickup" className="pickup-section section block">
      <div className="pickup-header">
        <h2>Адреса пунктов выдачи</h2>
        <p className="section-subtitle">
          Протестируйте электровелосипед бесплатно, перед подпиской.
        </p>
      </div>

      <div className="pickup-layout">
        <PickupList
          locations={pickupLocations}
          activeId={activeId}
          onSelect={handleSelect}
        />
        <MapView
          locations={pickupLocations}
          activeId={activeId}
          onSelect={handleSelect}
        />
      </div>
    </section>
  );
}
import { MapComponent } from "./MapComponent";

export function PickupLocationsSection() {
  return (
    <section id="pickup" className="section block">
      <h2>Адреса пунктов выдачи</h2>
      <p className="section-subtitle">
        Протестируйте электровелосипед бесплатно, перед подпиской.
      </p>
      <MapComponent />
    </section>
  );
}

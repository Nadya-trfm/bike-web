import promoBg from "../../media/_.svg";

export function PromoBanner() {
  return (
    <section className="section promo-banner">
      <div className="promo-copy">
        <p className="overline">IoT-модуль установлен бесплатно</p>
        <h2>С мая 2025 года это обязательное требование г. Москвы</h2>
      </div>
      <img src={promoBg} alt="Промо баннер" />
    </section>
  );
}

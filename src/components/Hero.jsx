import heroBg from "../../media/Frame_3.svg";

export function Hero() {
  return (
    <section className="hero section" style={{ backgroundImage: `url(${heroBg})` }}>
    
      <h1>Аренда электро-велосипедов для курьеров</h1>
      <p className="hero-subtitle">Рассрочка и аренда, сервис и ремонт, доставка по Москве</p>
      <div className="hero-actions">
        <a className="primary" href="#buyout">
          Каталог велосипедов
        </a>
        <a className="ghost-btn" href="#faq">
          Оставить заявку
        </a>
      </div>
    </section>
  );
}

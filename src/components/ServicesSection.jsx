import repairIcon from "../../media/Repair.svg";
import powerIcon from "../../media/Power.svg";
import fullIcon from "../../media/Full.svg";

export function ServicesSection() {
  return (
    <section id="business" className="section block">
      <h2>Услуги нашего сервиса</h2>
      <div className="services-grid">
        <article>
          <img src={repairIcon} alt="" />
          <h3>Выездной ремонт</h3>
          <p>Починим велосипед на месте с 10:00 до 20:00</p>
        </article>
        <article>
          <img src={powerIcon} alt="" />
          <h3>Замена и доставка</h3>
          <p>Замена девайса и возврат в пределах 30 км от МКАД</p>
        </article>
        <article>
          <img src={fullIcon} alt="" />
          <h3>Сервис 24/7</h3>
          <p>Поддержка в чате и по телефону каждый день</p>
        </article>
      </div>
    </section>
  );
}

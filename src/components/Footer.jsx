import logo from "../../media/logo.jpg";


export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <img src={logo} alt="zeon" className="footer-logo" />
          <p>Ежедневно 10:00 - 21:00, Москва</p>
          <a href="tel:+7000000000">+7 (000) 000-00-00</a>
          <a href="mailto:info@test.ru">info@test.ru</a>
        </div>
        <div className="footer-links">
          <a href="#buyout">Каталог</a>
          <a href="#faq">Пользование и оплата</a>
          <a href="#pickup">Доставка и возврат</a>
          <a href="#faq">Сервис и обслуживание</a>
        </div>
     
      </div>
  
    </footer>
  );
}

import { useState } from "react";
import logo from "../../media/logo.jpg";
import { Desktop, Mobile } from "../helpers/proportions";

const cities = [
  "Москва",
  "Санкт-Петербург",
  "Казань",
  "Альметьевск",
  "Калининград",
  "Тверь",
  "Вологда",
  "Нижнекамск",
  "Чебоксары",
  "Иваново",
  "Нижний Новгород",
  "Череповец",
  "Ижевск",
  "Псков",
  "Ярославль",
];

export function Header() {
  const [selectedCity, setSelectedCity] = useState("Москва");
  const [isMobMenuOpen, setMobMenuOpen] = useState(false);


  const handleMobMenuToggle = () => {
    setMobMenuOpen(!isMobMenuOpen);
  };

  return (
    <>
      <header className="top-header">
        <img src={logo} alt="zeon" className="logo" />
      
        <Desktop>
        <nav className="top-nav">
          <a href="#buyout">Каталог</a>
          <a href="#faq">Вопросы</a>
          <a href="#business">Для бизнеса</a>
        </nav>
        <div className="header-phone">
          <span className="header-phone__icon"></span>
           <a className="header-phone__link" href="tel:+70000000000">+7 (000) 000-00-00</a>
        </div>
        </Desktop>
     
        <Mobile>
          <button className="burger-menu" onClick={handleMobMenuToggle} aria-label="Меню">
          <span className="burger-menu__icon"></span>
        </button>
          {isMobMenuOpen && (
            <nav className="mobile-menu">
              <a href="#buyout">Каталог</a>
              <a href="#faq">Вопросы</a>
              <a href="#business">Для бизнеса</a>
            </nav>
          )}
        </Mobile>
      </header>
    </>
  );
}

export default Header;

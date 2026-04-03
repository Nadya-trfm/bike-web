import { useState } from "react";
import logo from "../../media/Sk.svg";
import locationIcon from "../../media/Без названия (1).svg";
import userIcon from "../../media/svg_1749028353484.svg";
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
  const [isCityOpen, setIsCityOpen] = useState(false);
  const [isMobMenuOpen, setMobMenuOpen] = useState(false);

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setIsCityOpen(false);
  };

  const handleMobMenuToggle = () => {
    setMobMenuOpen(!isMobMenuOpen);
  };

  return (
    <>
      <header className="top-header">
        <img src={logo} alt="zeon" className="logo" />
        <button className="city-trigger" onClick={() => setIsCityOpen(true)}>
          <span class="city-trigger__icon"></span>
          <span>{selectedCity}</span>
        </button>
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
      {isCityOpen && (
        <div className="city-overlay" onClick={() => setIsCityOpen(false)}>
          <div className="city-modal" onClick={(e) => e.stopPropagation()}>
            <div className="city-modal-head">
              <h3>Выберите город</h3>
              <button
                className="city-close"
                onClick={() => setIsCityOpen(false)}
                aria-label="Закрыть"
              >
                x
              </button>
            </div>
            <div className="city-grid">
              {cities.map((city) => (
                <button
                  key={city}
                  className={city === selectedCity ? "city-item active" : "city-item"}
                  onClick={() => handleCitySelect(city)}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;

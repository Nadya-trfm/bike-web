import heroBg from "../../media/Frame_3.svg";
import { useState } from 'react';
import { ContactForm } from './ContactForm';

export function Hero() {
  const [showContactForm, setShowContactForm] = useState(false);

  const handleContactFormOpen = (e) => {
    e.preventDefault();
    setShowContactForm(true);
  };

  const handleContactFormClose = () => {
    setShowContactForm(false);
  };

  return (
    <>
      <section className="hero section" style={{ backgroundImage: `url(${heroBg})` }}>
        <h1>Аренда электро-велосипедов для курьеров</h1>
        <p className="hero-subtitle">Рассрочка и аренда, сервис и ремонт, доставка по Москве</p>
        <div className="hero-actions">
          <a className="primary" href="#buyout">
            Каталог велосипедов
          </a>
          <button className="ghost-btn" onClick={handleContactFormOpen}>
            Оставить заявку
          </button>
        </div>
      </section>
      
      {showContactForm && (
        <ContactForm onClose={handleContactFormClose} />
      )}
    </>
  );
}

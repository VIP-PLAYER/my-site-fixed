import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-left">
          <ul>
            <li>Главная</li>
            <li>О компании</li>
            <li>Наши работы</li>
            <li>Отзывы</li>
            <li>Статьи</li>
          </ul>
        </div>
        <div className="footer-center">
          <img src="/kondoor.png" className="footer-logo" />
        </div>
        <div className="footer-right">
          <div>
            Москва, ул. Новоярзанская,
            <br />
            д. 26к1, Loft Factory
          </div>
          <a href="tel:+79255179971">+7 (925) 517-99-71</a>
          <br />
          <a href="mailto:info@kondoor.ru">info@kondoor.ru</a>
          <div className="footer-socials">
            <a href="https://t.me/" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
              <img src="/telegram.png" alt="Telegram" />
            </a>
            <a href="https://vk.com/" target="_blank" rel="noopener noreferrer" aria-label="VK">
              <img src="/VK.png" alt="VK" />
            </a>
            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <img src="/Whatsapp.png" alt="WhatsApp" />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">Изображение от Freepik</div>
    </footer>
  );
};

export default Footer;
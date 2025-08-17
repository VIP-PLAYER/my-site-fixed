import React from "react";
import "./Header.css";
import { FaTelegramPlane } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Header = () => (
  <header className="header">
    <div className="header__container">
      <div className="header__logo" >
        <img src='/kondoor.png' alt="KONDOOR logo" className="header__logo-img" />
        <span className="header__logo-text"></span>
      </div>
      <div className="header__nav">
        <ul className="header__menu">
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? 'header__menu-link active' : 'header__menu-link'}>Главная</NavLink>
          </li>
          <li>
            <NavLink to="/company" className={({ isActive }) => isActive ? 'header__menu-link active' : 'header__menu-link'}>О компании</NavLink>
          </li>
          <li>
            <NavLink to="/our-work" className={({ isActive }) => isActive ? 'header__menu-link active' : 'header__menu-link'}>Наши работы</NavLink>
          </li>
          <li>
            <NavLink to="/reviews" className={({ isActive }) => isActive ? 'header__menu-link active' : 'header__menu-link'}>Отзывы</NavLink>
          </li>
          <li>
            <NavLink to="/articles" className={({ isActive }) => isActive ? 'header__menu-link active' : 'header__menu-link'}>Статьи</NavLink>
          </li>
          <li>
            <NavLink to="/contacts" className={({ isActive }) => isActive ? 'header__menu-link active' : 'header__menu-link'}>Контакты</NavLink>
          </li>
        </ul>
      </div>
      <div className="header__contact" >
        <FaTelegramPlane className="header__contact-icon" />
        <span className="header__contact-phone">+7 (925) 517-99-71</span>
      </div>
    </div>
  </header>
);

export default Header;
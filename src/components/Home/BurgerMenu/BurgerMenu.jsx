import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./BurgerMenu.css";

const BurgerMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="burger-nav">
      <button className="burger-btn" onClick={() => setOpen(!open)}>
        <span />
        <span />
        <span />
      </button>
      <div className={`burger-menu${open ? " open" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Главная</Link>
        <Link to="/company" onClick={() => setOpen(false)}>О компании</Link>
        <Link to="/our-work" onClick={() => setOpen(false)}>Наши работы</Link>
        <Link to="/reviews" onClick={() => setOpen(false)}>Отзывы</Link>
        <Link to="/articles" onClick={() => setOpen(false)}>Статьи</Link>
        <Link to="/contacts" onClick={() => setOpen(false)}>Контакты</Link>
      </div>
    </nav>
  );
};

export default BurgerMenu;
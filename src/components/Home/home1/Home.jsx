import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => (
  <div className="home">
    <section className="home-hero">
      <div className="home-hero__bg" />
      <div className="home-hero__content">
        <h1 className="home-hero__title">
          KONDOOR - ЭТО ЛЮБАЯ МЕБЕЛЬ<br />НА ЗАКАЗ ОТ ПРОИЗВОДИТЕЛЯ
        </h1>
        <Link to="zakaz" className="home-hero__btn">Заказать изделие</Link>
      </div>
    </section>

    <section className="home-about">
      <h2 className="home-about__title">О КОМПАНИИ</h2>
      <p className="home-about__desc">
        Компания «Kondoor» специализируется на изготовлении мебели из массива ценных пород древесины с 2004 года. 
        Наличие производственной линии и современного оборудования позволяет нашим столярам мастерски выполнять индивидуальные авторские заказы, соответствующие европейским стандартам качества.
      </p>
      <div className="home-about__stats">
        <div className="home-about__stat"><span>19</span><br />лет работы</div>
        <div className="home-about__stat"><span>3642</span><br />выполненных проектов</div>
        <div className="home-about__stat"><span>20</span><br />городов России</div>
        <Link to="about" className="home-about__btn">Подробнее о нас</Link>
      </div>
    </section>

    <section className="home-features">
      <h2 className="home-features__title">ЦЕННОСТЬ ДЕРЕВЯННЫХ ИЗДЕЛИЙ ИЗ МАССИВА</h2>
      <div className="home-features__list">
        <div className="home-features__item">
          <div className="home-features__icon"><img src="/pererabotka.png" /></div>
          <div className="home-features__text">Экологичность и натуральность</div>
        </div>
        <div className="home-features__item">
          <div className="home-features__icon"><img src="/craska.png" /></div>
          <div className="home-features__text">Возможность изготовления по индивидуальным эскизам</div>
        </div>
        <div className="home-features__item">
          <div className="home-features__icon"><img src="/instrument.png"/></div>
          <div className="home-features__text">Простота монтажа</div>
        </div>
        <div className="home-features__item">
          <div className="home-features__icon"><img src="/zvukudar.png"/></div>
          <div className="home-features__text">Повышенная звуко- и теплоизоляция</div>
        </div>
      </div>
    </section>
  </div>
);

export default Home;
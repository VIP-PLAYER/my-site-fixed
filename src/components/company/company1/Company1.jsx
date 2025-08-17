import React from 'react';
import './Company1.css';
import { Link } from 'react-router-dom';

export default function Company1() {
  return (
    <div className="company">
      <section className="company-hero">
        <div className="company-hero__content">
          <h1 className="company-hero__title">О КОМПАНИИ</h1>
          <p className="company-hero__desc">
            Столярная мастерская «Kondoor» занимается изготовлением эксклюзивных изделий из дерева по индивидуальным проектам с 2004 года
          </p>
          <Link to="/zakaz" className="company-hero__btn">Заказать изделие</Link>
        </div>
      </section>
      <section className="company-values">
        <h2 className="company-values__title">НАШИ ЦЕННОСТИ</h2>
        <div className="company-values__list">
          <div className="company-value">
            <span className="company-value__icon"><img src="/time.png" alt="" /></span>
            <div>Выполнение заказа<br />строго в срок</div>
          </div>
          <div className="company-value">
            <span className="company-value__icon"><img src="/Kachestvo.png" alt="" /></span>
            <div>Высокое качество<br />изделий</div>
          </div>
          <div className="company-value">
            <span className="company-value__icon"><img src="/person.png" alt="" /></span>
            <div>Индивидуальный<br />подход к каждому заказу</div>
          </div>
          <div className="company-value">
            <span className="company-value__icon"><img src="/price.png" alt="" /></span>
            <div>Конкурентоспособные<br />цены</div>
          </div>
          <div className="company-value">
            <span className="company-value__icon"><img src="/opat.png" alt="" /></span>
            <div>Опыт<br />и профессионализм<br />нашей команды</div>
          </div>
        </div>
      </section>
    </div>
  );
}
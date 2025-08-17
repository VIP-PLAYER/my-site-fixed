import React from 'react';
import './Company2.css';

export default function Company2() {
  return (
    <div className="company2">
      <section className="company2-materials">
        <div className="company2-materials__row">
          <div className="company2-materials__text">
            МЫ РАБОТАЕМ ТОЛЬКО<br />
            С ЭКОЛОГИЧЕСКИ ЧИСТЫМИ<br />
            МАТЕРИАЛАМИ
          </div>
          <div className="company2-materials__circle">БЕРЕЗОВАЯ<br />ФАНЕРА</div>
          <div className="company2-materials__circle">МАССИВ ДЕРЕВА<br />ТВЕРДЫХ ПОРОД</div>
          <div className="company2-materials__circle">ВЫСОКОСОРТНАЯ<br />МДФ</div>
        </div>
        <div className="company2-materials__row">
          <div className="company2-materials__circle">ШПОНЫ<br />РАЗЛИЧНЫХ<br />ПОРОД</div>
          <div className="company2-materials__text company2-materials__text--right">
            В СВОИХ РАБОТАХ МЫ<br />
            <b>НЕ ИСПОЛЬЗУЕМ ДСП</b>
          </div>
        </div>
      </section>
      <section className="company2-finishes">
        <h2 className="company2-finishes__title">ВАРИАНТЫ ОТДЕЛКИ</h2>
        <div className="company2-finishes__gallery">
          <div className="company2-finishes__item">
            <img src="/korativ.png" alt="Декоративная штукатурка" />
            <div>ДЕКОРАТИВНАЯ<br />ШТУКАТУРКА</div>
          </div>
          <div className="company2-finishes__item">
            <img src="/kamenshipion.png" alt="Каменный шпон" />
            <div>КАМЕННЫЙ ШПОН</div>
          </div>
          <div className="company2-finishes__item">
            <img src="/metalizasia.png" alt="Металлизация" />
            <div>МЕТАЛЛИЗАЦИЯ</div>
          </div>
          <div className="company2-finishes__item">
            <img src="/emal.png" alt="Покраска эмалью" />
            <div>ПОКРАСКА ЭМАЛЬЮ</div>
          </div>
          <div className="company2-finishes__item">
            <img src="/karkas.png" alt="Каркас из металла" />
            <div>КАРКАС ИЗ МЕТАЛЛА</div>
          </div>
        </div>
      </section>
    </div>
  );
}
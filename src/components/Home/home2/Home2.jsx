import React from "react";
import "./Home2.css";
import { Link } from "react-router-dom";

function Home2() {
  return (
      <div className="home2">
    <section className="home2-works">
      <div className="home2-works__header">
        <h2 className="home2-works__title">НАШИ РАБОТЫ</h2>
        <Link to="/allworks" className="home2-works__btn">Посмотреть все работы</Link>
      </div>
      <div className="home2-works__gallery">
        <div className="home2-works__item"><img src="/homelestnisa.png" /><span>СТЕНОВЫЕ ПАНЕЛИ</span></div>
        <div className="home2-works__item"><img src="/garderob.png" /><span>ГАРДЕРОБНЫЕ</span></div>
        <div className="home2-works__item"><img src="/shkaf.png" /><span>ШКАФЫ</span></div>
        <div className="home2-works__item"><img src="/spalni.png" /><span>СПАЛЬНИ</span></div>
        <div className="home2-works__item"><img src="/homedetski.png" /><span>ДЕТСКИЕ КОМНАТЫ</span></div>
        <div className="home2-works__item"><img src="/homekuhna.png" /><span>КУХОННЫЕ ГАРНИТУРЫ</span></div>
      </div>
    </section>

    <section className="home2-process">
      <h2 className="home2-process__title">КАК СОЗДАЮТСЯ НАШИ ИЗДЕЛИЯ</h2>
      <div className="home2-process__steps">
        <div className="home2-process__step">
          <img src="/vizulizasia.png" />
          <div className="home2-process__caption">ВИЗУАЛИЗАЦИЯ</div>
        </div>
        <div className="home2-process__step">
          <img src="/cherteji.png" />
          <div className="home2-process__caption">ЧЕРТЕЖИ</div>
        </div>
        <div className="home2-process__step">
          <img src="/izgotevlenieHome.png" />
          <div className="home2-process__caption">ИЗГОТОВЛЕНИЕ ИЗДЕЛИЯ</div>
        </div>
        <div className="home2-process__step">
          <img src="/dostavkaHome.png" />
          <div className="home2-process__caption">ДОСТАВКА И УСТАНОВКА</div>
        </div>
      </div>
    </section>
  </div>
  )
}

export default Home2;

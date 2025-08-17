import React from "react";
import "./Contacts2.css";

function Contacts2() {
  return (
    <section className="contacts2-section">
      <div className="contacts2-info">
        <div className="contacts2-left">
          <p>Позвоните нам<br />
            <a href="tel:+79255179971">+7 (925) 517-99-71</a>
          </p>
          <p>Напишите нам<br />
            <a href="mailto:info@kondoor.ru">info@kondoor.ru</a>
          </p>
          <p>Социальные сети<br />
            <a href="#"><i className="fa fa-telegram"></i></a>
            <a href="#"><i className="fa fa-vk"></i></a>
            <a href="#"><i className="fa fa-instagram"></i></a>
          </p>
        </div>
        <div className="contacts2-right">
          <p>Приезжайте к нам<br />
            Москва, ул. Новоорловская, дом 26 корпус 1, Loft Factory
          </p>
          <p>
            Перед визитом в офис убедительная просьба согласовать с нами время Вашего визита по телефону.
          </p>
        </div>
      </div>
      <div className="contacts2-map">
        <iframe
          src="https://yandex.ru/map-widget/v1/?um=constructor%3Aexample"
          width="100%"
          height="350"
          frameBorder="0"
          title="map"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
}

export default Contacts2;
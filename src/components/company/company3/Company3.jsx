import React from "react";
import "./Company3.css";

export default function Company3() {
  return (
    <div className="company3">
      <section className="company3-hardware">
        <h2 className="company3-title">ФУРНИТУРА И КОМПЛЕКТУЮЩИЕ</h2>
        <p className="company3-subtitle">Применяем самую качественную фурнитуру</p>
        <div className="company3-hardware__list">
          <div className="company3-hardware__item">
            <img src="/komplekt1.png" alt="Система открывания фасадов" />
            <div className="company3-hardware__desc">Система открывания фасадов, скрытые ручки, push-механизмы</div>
          </div>
          <div className="company3-hardware__item">
            <img src="/komplekt2.png" alt="Петли и доводчики" />
            <div className="company3-hardware__desc">Петли для фасадов и доводчики ведущих мировых брендов</div>
          </div>
          <div className="company3-hardware__item">
            <img src="/komplekt3.png" alt="Вставки и профили" />
            <div className="company3-hardware__desc">Вставки и профили из алюминия, стали, массива дерева</div>
          </div>
          <div className="company3-hardware__item">
            <img src="/komplekt4.png" alt="Встроенная подсветка" />
            <div className="company3-hardware__desc">Встроенная подсветка</div>
          </div>
        </div>
      </section>
      <section className="company3-production">
        <h2 className="company3-title">О ПРОИЗВОДСТВЕ</h2>
        <div className="company3-production__list">
          <div className="company3-production__item">
            <img src="/companyposled1.png" alt="Производство 1" />
            <div className="company3-production__desc">
              Модерн-стиль. Современное оборудование и опытные мастера обеспечивают высокое качество изделий.
            </div>
          </div>
          <div className="company3-production__item">
            <img src="/companyposled2.png" alt="Производство 2" />
            <div className="company3-production__desc">
              Индивидуальный подход к каждому заказу, контроль качества на всех этапах производства.
            </div>
          </div>
          <div className="company3-production__item">
            <img src="/companyposled3.png" alt="Производство 3" />
            <div className="company3-production__desc">
              Используем только экологически чистые материалы и современные технологии.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
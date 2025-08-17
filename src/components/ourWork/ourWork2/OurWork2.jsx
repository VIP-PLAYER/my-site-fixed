import React from "react";
import "./OurWork2.css";

const works = [
  {
    img: "/our1.png",
    title: "Комплексные отделки интерьеров",
    desc: "Реализуем проекты любой сложности: от квартир до ресторанов и офисов."
  },
  {
    img: "/our2.png",
    title: "Гардеробные",
    desc: "Индивидуальные решения для хранения одежды и аксессуаров."
  },
  {
    img: "/our3.png",
    title: "Кухни",
    desc: "Эксклюзивные кухни из массива и шпона, любые размеры и конфигурации."
  },
  {
    img: "/our4.png",
    title: "Столовые группы",
    desc: "Столы, стулья, банкетки и другая мебель для столовых зон."
  },
  {
    img: "/our5.png",
    title: "Детские",
    desc: "Функциональная и безопасная мебель для детских комнат."
  },
  {
    img: "/our6.png",
    title: "Гостиные",
    desc: "Стеллажи, ТВ-зоны, комоды и другая мебель для гостиной."
  },
  {
    img: "/our7.png",
    title: "Мебель в ванную",
    desc: "Влагостойкая мебель из массива и шпона для ванных комнат."
  },
  {
    img: "/our8.png",
    title: "Шкафы",
    desc: "Встроенные и корпусные шкафы по индивидуальным размерам."
  },
  {
    img: "/our9.png",
    title: "Тумбы и комоды",
    desc: "Тумбы, комоды, прикроватные столики для любых помещений."
  },
  {
    img: "/our10.png",
    title: "Скамьи",
    desc: "Деревянные и мягкие скамьи для прихожих, кухонь и других зон."
  },
  {
    img: "/our11.png",
    title: "Двери и перегородки",
    desc: "Межкомнатные двери и декоративные перегородки из дерева."
  },
  {
    img: "/our12.png",
    title: "Кабинеты",
    desc: "Письменные столы, стеллажи и другая мебель для кабинетов."
  }
];

export default function OurWork2() {
  return (
    <section className="ourwork2">
      <div className="ourwork2-grid">
        {works.map((work, idx) => (
          <div className="ourwork2-item" key={idx}>
            <img src={work.img} alt={work.title} />
            <div className="ourwork2-item__title">{work.title}</div>
            <div className="ourwork2-item__desc">{work.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
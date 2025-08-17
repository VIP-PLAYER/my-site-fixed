import React from "react";
import "./Feedpack2.css";

const feedbacks = [
  { img: "/pack1.png" },
  { img: "/pack2.png" },
  { img: "/pack3.png" },
  { img: "/pack4.png" },
  { img: "/pack5.png" },
  { img: "/pack6.png" },
  { img: "/pack7.png" },
  { img: "/pack8.png" },
  { img: "/pack9.png" },
  { img: "/pack10.png" },
  { img: "/pack11.png" },
  { img: "/pack12.png" }
];

export default function Feedpack2() {
  return (
    <section className="feedpack2">
      <h2 className="feedpack2-title">Отзывы наших клиентов</h2>
      <div className="feedpack2-grid">
        {feedbacks.map((fb, idx) => (
          <div className="feedpack2-item" key={idx}>
            <img src={fb.img} alt={fb.alt || `Отзыв ${idx+1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}
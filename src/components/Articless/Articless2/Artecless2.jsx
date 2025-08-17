import React, { useState } from "react";
import "./Artecless2.css";

const articles = Array(5).fill({
  title: "Заголовок статьи",
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec aliquet, enim nec sollicitudin dictum, massa magna dictum ex, nec dictum magna ex nec magna. Etiam euismod, magna eu dictum dictum, magna magna dictum magna, eu dictum magna magna eu magna.",
  image: "/articless.png",
  link: "#"
});

export default function Artecless2() {
  const [opened, setOpened] = useState(Array(articles.length).fill(false));

  const handleOpen = idx => {
    setOpened(prev => prev.map((v, i) => (i === idx ? true : v)));
  };
  const handleClose = idx => {
    setOpened(prev => prev.map((v, i) => (i === idx ? false : v)));
  };

  return (
    <section className="articless2-list">
      {articles.map((art, idx) => (
        <div className="articless2-card" key={idx}>
          <img className="articless2-img" src={art.image} alt={art.title} />
          <div className="articless2-info">
            <h3>{art.title}</h3>
            <p>
              {opened[idx]
                ? art.text + " Mauris convallis, urna vel vulputate placerat, libero dolor tincidunt nisi, vel aliquet massa libero nec elit. Sed euismod, erat vel aliquet bibendum, nunc nisi dignissim nisi, ac ultricies libero massa vel nunc. "
                : art.text}
            </p>
            {!opened[idx] ? (
              <button className="articless2-link" onClick={() => handleOpen(idx)}>
                Читать далее
              </button>
            ) : (
              <button className="articless2-link" onClick={() => handleClose(idx)}>
                Скрыть
              </button>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
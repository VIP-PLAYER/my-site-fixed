import React, { useState } from "react";
import "./Home4.css";

export default function Home4() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: "Сколько будет стоить мой заказ?",
      answer: "Стоимость зависит от размеров, материала и сложности изделия. Оставьте заявку, и мы рассчитаем точную стоимость для вашего проекта."
    },
    {
      question: "Какие материалы вы используете?",
      answer: "Мы работаем с массивом ценных пород древесины: дуб, ясень, орех, береза. Все материалы экологически чистые и имеют сертификаты качества."
    },
    {
      question: "Сколько времени займет изготовление?",
      answer: "Сроки изготовления зависят от сложности проекта. Обычно это от 2 до 6 недель. Мы всегда соблюдаем оговоренные сроки."
    },
    {
      question: "Предоставляете ли вы гарантию?",
      answer: "Да, мы предоставляем гарантию на все наши изделия сроком от 2 лет. Также осуществляем послегарантийное обслуживание."
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };
// Frequently Asked Questions
  return (
    <div className="faq-block">
      <div className="faq-content">
        <h3 className="faq-title">ВОПРОСЫ И ОТВЕТЫ</h3>
        <div className="faq-grid">
          <div className="faq-col">
            {faqs.slice(0, 2).map((faq, index) => (
              <div key={index} className="faq-item">
                <div className="faq-row" onClick={() => toggleFaq(index)}>
                  <span className="faq-question">{faq.question}</span>
                  <span className={`faq-plus ${openFaq === index ? 'open' : ''}`}>
                    {openFaq === index ? '−' : '+'}
                  </span>
                </div>
                {openFaq === index && (
                  <div className="faq-answer">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="faq-col">
            {faqs.slice(2, 4).map((faq, index) => (
              <div key={index + 2} className="faq-item">
                <div className="faq-row" onClick={() => toggleFaq(index + 2)}>
                  <span className="faq-question">{faq.question}</span>
                  <span className={`faq-plus ${openFaq === index + 2 ? 'open' : ''}`}>
                    {openFaq === index + 2 ? '−' : '+'}
                  </span>
                </div>
                {openFaq === index + 2 && (
                  <div className="faq-answer">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

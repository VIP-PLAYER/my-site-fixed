import React from 'react';
import './AllWorks.css';

const works = [
  { img: '/garderob.png', title: 'Мебель 1' },
  { img: '/homekuhna.png', title: 'Мебель 2' },
  { img: '/panel2.webp', title: 'Мебель 3' },
  { img: '/spalni2.jpg', title: 'Мебель 4' },
  { img: '/garderob3.webp', title: 'Мебель 5' },
  { img: '/kuhny3.jpg', title: 'Мебель 6' },
  { img: '/tualet.jpg', title: 'Мебель 7' },
  { img: '/homedetski.png', title: 'Мебель 8' },
  { img: '/shkaf.png', title: 'Мебель 9' },
  { img: '/garderob2.jpg', title: 'Мебель 10' },
  { img: '/korativ.png', title: 'Мебель 11' },
  { img: '/homelestnisa.png', title: 'Мебель 12' },
  { img: '/kuhny2.jpg', title: 'Мебель 13' },
  { img: '/mebel.jpg', title: 'Мебель 14' },
  { img: '/gostnisa.jpg', title: 'Мебель 15' },
  { img: '/kuhny4.jpg', title: 'Мебель 16' }
];

function AllWorks() {
  return (
    <section className="allworks-section">
      <div className="allworks-grid">
        {works.map((work, idx) => (
          <div className="allworks-card" key={idx}>
            <img src={work.img} alt={work.title} />
            <div className="allworks-card-title">{work.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AllWorks;
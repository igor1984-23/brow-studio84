import { useState, useEffect } from 'react';
import api from '../api/client';
import ServiceCard from './ServiceCard';
import './Services.css';

export default function Services() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('/services')
      .then(({ data }) => setCategories(data.data.categories))
      .catch(() => {});
  }, []);

  return (
    <section className="section section-dark services" id="services">
      <div className="container">
        <div className="section-title">
          <h2>Наши услуги</h2>
          <p>Профессиональный уход за бровями и ресницами с использованием премиальных материалов</p>
        </div>
        <div className="services__grid">
          {categories.map((cat) => (
            <ServiceCard key={cat.id} category={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}

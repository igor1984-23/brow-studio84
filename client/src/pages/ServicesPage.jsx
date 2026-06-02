import { useState, useEffect } from 'react';
import api from '../api/client';
import AppointmentForm from '../components/AppointmentForm';
import './ServicesPage.css';

export default function ServicesPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('/services')
      .then(({ data }) => setCategories(data.data.categories))
      .catch(() => {});
  }, []);

  return (
    <div className="services-page">
      <div className="services-page__hero">
        <div className="container">
          <h1>Наши услуги</h1>
          <p>Полный список услуг и цен</p>
        </div>
      </div>

      <div className="container services-page__content">
        {categories.map((cat) => (
          <div key={cat.id} className="services-page__category">
            <h2>{cat.name}</h2>
            {cat.description && <p className="services-page__cat-desc">{cat.description}</p>}
            <div className="services-page__list">
              {cat.services.map((svc) => (
                <div key={svc.id} className="services-page__item">
                  <div className="services-page__item-info">
                    <h3>{svc.name}</h3>
                    {svc.description && <p>{svc.description}</p>}
                  </div>
                  <div className="services-page__item-meta">
                    <span className="services-page__price">{svc.price} ₽</span>
                    <span className="services-page__duration">{svc.duration} мин</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <AppointmentForm />
    </div>
  );
}

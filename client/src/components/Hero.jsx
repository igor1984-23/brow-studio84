import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__overlay" />
      <div className="container hero__content">
        <h1 className="hero__title">Brow Studio</h1>
        <p className="hero__subtitle">
          Аппаратное восстановление бровей, коррекция и ламинирование
        </p>
        <p className="hero__desc">
          Натуральные брови, которые подчеркнут вашу индивидуальность.
          Премиальные материалы, аппаратные методики и профессиональный уход.
        </p>
        <div className="hero__actions">
          <Link to="/services" className="btn btn-primary">Наши услуги</Link>
          <a href="/#appointment" className="btn btn-outline">Записаться онлайн</a>
        </div>
      </div>
    </section>
  );
}

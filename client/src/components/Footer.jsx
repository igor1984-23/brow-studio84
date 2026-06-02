import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer section-dark">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__col">
            <h3 className="footer__title">Brow Studio</h3>
            <p className="footer__text">
              Студия аппаратного восстановления бровей, коррекции и ламинирования.
              Индивидуальный подход к каждой клиентке.
            </p>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Услуги</h4>
            <ul className="footer__list">
              <li><Link to="/services">Коррекция бровей</Link></li>
              <li><Link to="/services">Ламинирование</Link></li>
              <li><Link to="/services">Восстановление</Link></li>
              <li><Link to="/services">Окрашивание</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Контакты</h4>
            <ul className="footer__list">
              <li>+7 (999) 123-45-67</li>
              <li>info@browstudio.ru</li>
              <li>г. Москва, ул. Примерная, 12</li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Режим работы</h4>
            <ul className="footer__list">
              <li>Пн–Пт: 10:00 – 20:00</li>
              <li>Сб: 10:00 – 18:00</li>
              <li>Вс: выходной</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Brow Studio. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}

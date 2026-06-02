import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useState } from 'react';
import './Header.css';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">
          Brow Studio
        </Link>

        <button
          className={`header__burger ${menuOpen ? 'header__burger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Меню"
        >
          <span /><span /><span />
        </button>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          <Link to="/" className="header__link" onClick={() => setMenuOpen(false)}>Главная</Link>
          <Link to="/services" className="header__link" onClick={() => setMenuOpen(false)}>Услуги</Link>
          <a href="/#contact" className="header__link" onClick={() => setMenuOpen(false)}>Контакты</a>

          {user ? (
            <div className="header__auth">
              <Link to="/profile" className="header__link">Личный кабинет</Link>
              <button className="btn btn-outline header__btn" onClick={handleLogout}>Выйти</button>
            </div>
          ) : (
            <div className="header__auth">
              <Link to="/login" className="btn btn-primary header__btn">Войти</Link>
              <Link to="/register" className="btn btn-outline header__btn">Регистрация</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

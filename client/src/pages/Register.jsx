import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Auth.css';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(form);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Ошибка регистрации');
    }
  };

  if (success) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>Регистрация завершена</h2>
          <p style={{ marginTop: 16, opacity: 0.8 }}>Проверьте вашу почту для подтверждения email.</p>
          <p style={{ marginTop: 8, opacity: 0.6, fontSize: '0.9rem' }}>Через 3 секунды вы будете перенаправлены на страницу входа.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Регистрация</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Имя *</label>
            <input name="name" value={form.name} onChange={handleChange} required placeholder="Ваше имя" />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.ru" />
          </div>
          <div className="form-group">
            <label>Телефон</label>
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="+7 (999) 123-45-67" />
          </div>
          <div className="form-group">
            <label>Пароль *</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} required minLength={8} placeholder="Не менее 8 символов" />
          </div>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="btn btn-primary auth-btn">Зарегистрироваться</button>
        </form>
        <div className="auth-links">
          <Link to="/login">Уже есть аккаунт? Войти</Link>
        </div>
      </div>
    </div>
  );
}

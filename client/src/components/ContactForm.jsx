import { useState } from 'react';
import api from '../api/client';
import './ContactForm.css';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatus(null);

    try {
      const { data } = await api.post('/contacts', form);
      if (data.success) {
        setStatus('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.');
        setForm({ name: '', email: '', phone: '', message: '' });
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Ошибка отправки. Попробуйте позже.');
    }
  };

  return (
    <section className="section section-dark contact-form" id="contact">
      <div className="container">
        <div className="section-title">
          <h2>Свяжитесь с нами</h2>
          <p>Задайте вопрос или запишитесь на консультацию</p>
        </div>
        <form className="contact-form__form" onSubmit={handleSubmit}>
          <div className="grid-2">
            <div className="form-group">
              <label>Имя *</label>
              <input name="name" value={form.name} onChange={handleChange} required placeholder="Ваше имя" />
            </div>
            <div className="form-group">
              <label>Телефон</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="+7 (999) 123-45-67" />
            </div>
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.ru" />
          </div>
          <div className="form-group">
            <label>Сообщение *</label>
            <textarea name="message" value={form.message} onChange={handleChange} required placeholder="Ваш вопрос или пожелание..." />
          </div>
          {error && <p className="form-error">{error}</p>}
          {status && <p className="contact-form__success">{status}</p>}
          <button type="submit" className="btn btn-primary">Отправить</button>
        </form>
      </div>
    </section>
  );
}

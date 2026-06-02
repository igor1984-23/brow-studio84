import { useState, useEffect } from 'react';
import api from '../api/client';
import './AppointmentForm.css';

export default function AppointmentForm() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ clientName: '', clientEmail: '', clientPhone: '', serviceId: '', date: '', notes: '' });
  const [status, setStatus] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/services')
      .then(({ data }) => setCategories(data.data.categories))
      .catch(() => {});
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatus(null);

    try {
      const { data } = await api.post('/appointments', form);
      if (data.success) {
        setStatus('Заявка отправлена! Мы свяжемся с вами для подтверждения времени.');
        setForm({ clientName: '', clientEmail: '', clientPhone: '', serviceId: '', date: '', notes: '' });
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Ошибка отправки. Попробуйте позже.');
    }
  };

  return (
    <section className="section section-light appointment-form" id="appointment">
      <div className="container">
        <div className="section-title">
          <h2>Запись онлайн</h2>
          <p>Выберите удобное время и услугу</p>
        </div>
        <form className="appointment-form__form" onSubmit={handleSubmit}>
          <div className="grid-2">
            <div className="form-group">
              <label>Имя *</label>
              <input name="clientName" value={form.clientName} onChange={handleChange} required placeholder="Ваше имя" style={{ color: '#1C3F1F', borderColor: '#d0c8b8', background: '#fff' }} />
            </div>
            <div className="form-group">
              <label>Телефон *</label>
              <input name="clientPhone" value={form.clientPhone} onChange={handleChange} required placeholder="+7 (999) 123-45-67" style={{ color: '#1C3F1F', borderColor: '#d0c8b8', background: '#fff' }} />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Email *</label>
              <input name="clientEmail" type="email" value={form.clientEmail} onChange={handleChange} required placeholder="your@email.ru" style={{ color: '#1C3F1F', borderColor: '#d0c8b8', background: '#fff' }} />
            </div>
            <div className="form-group">
              <label>Услуга</label>
              <select name="serviceId" value={form.serviceId} onChange={handleChange} style={{ color: '#1C3F1F', borderColor: '#d0c8b8', background: '#fff' }}>
                <option value="">Любая</option>
                {categories.map((cat) => (
                  <optgroup key={cat.id} label={cat.name}>
                    {cat.services.map((svc) => (
                      <option key={svc.id} value={svc.id}>{svc.name} — {svc.price} ₽</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Дата и время *</label>
              <input name="date" type="datetime-local" value={form.date} onChange={handleChange} required style={{ color: '#1C3F1F', borderColor: '#d0c8b8', background: '#fff' }} />
            </div>
            <div className="form-group">
              <label>Примечание</label>
              <input name="notes" value={form.notes} onChange={handleChange} placeholder="Пожелания к процедуре" style={{ color: '#1C3F1F', borderColor: '#d0c8b8', background: '#fff' }} />
            </div>
          </div>
          {error && <p className="form-error">{error}</p>}
          {status && <p className="appointment-form__success">{status}</p>}
          <button type="submit" className="btn btn-primary">Отправить заявку</button>
        </form>
      </div>
    </section>
  );
}

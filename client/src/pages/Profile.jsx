import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../api/client';
import './Profile.css';

export default function Profile() {
  const { user, loading, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ name: '', phone: '', email: '' });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [message, setMessage] = useState('');
  const [passMessage, setPassMessage] = useState('');
  const [error, setError] = useState('');
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (!loading && !user) navigate('/login');
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      setProfile({ name: user.name || '', phone: user.phone || '', email: user.email || '' });
      api.get(`/appointments/my?email=${user.email}`)
        .then(({ data }) => setAppointments(data.data.appointments))
        .catch(() => {});
    }
  }, [user]);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await updateProfile({ name: profile.name, phone: profile.phone });
      setMessage('Профиль обновлён');
    } catch (err) {
      setError(err.response?.data?.error || 'Ошибка обновления');
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setPassMessage('');
    try {
      await api.put('/profile/password', passwords);
      setPassMessage('Пароль изменён');
      setPasswords({ currentPassword: '', newPassword: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Ошибка смены пароля');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (loading) return <div className="profile-loading">Загрузка...</div>;
  if (!user) return null;

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>Личный кабинет</h1>
          <button className="btn btn-outline" onClick={handleLogout}>Выйти</button>
        </div>

        <div className="profile-grid">
          <div className="profile-card">
            <h3>Мои данные</h3>
            <form onSubmit={handleProfileSubmit}>
              <div className="form-group">
                <label>Email</label>
                <input value={profile.email} disabled style={{ opacity: 0.6 }} />
              </div>
              <div className="form-group">
                <label>Имя</label>
                <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Телефон</label>
                <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
              </div>
              {message && <p className="profile-success">{message}</p>}
              {error && <p className="form-error">{error}</p>}
              <button type="submit" className="btn btn-primary">Сохранить</button>
            </form>

            <h3 style={{ marginTop: 40 }}>Сменить пароль</h3>
            <form onSubmit={handlePasswordSubmit}>
              <div className="form-group">
                <label>Текущий пароль</label>
                <input type="password" value={passwords.currentPassword}
                  onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                  required placeholder="••••••••" />
              </div>
              <div className="form-group">
                <label>Новый пароль</label>
                <input type="password" value={passwords.newPassword}
                  onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                  required minLength={8} placeholder="Не менее 8 символов" />
              </div>
              {passMessage && <p className="profile-success">{passMessage}</p>}
              <button type="submit" className="btn btn-primary">Изменить пароль</button>
            </form>
          </div>

          <div className="profile-card">
            <h3>Мои записи</h3>
            {appointments.length === 0 ? (
              <p style={{ opacity: 0.6, marginTop: 16 }}>У вас пока нет записей.</p>
            ) : (
              <div className="profile-appointments">
                {appointments.map((a) => (
                  <div key={a.id} className="profile-appointment">
                    <div className="profile-appointment__date">
                      {new Date(a.date).toLocaleDateString('ru-RU', {
                        day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
                      })}
                    </div>
                    <div className="profile-appointment__status" data-status={a.status}>
                      {a.status === 'pending' ? 'Ожидает подтверждения' :
                       a.status === 'confirmed' ? 'Подтверждено' :
                       a.status === 'completed' ? 'Выполнено' : 'Отменено'}
                    </div>
                    {a.notes && <div className="profile-appointment__notes">{a.notes}</div>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

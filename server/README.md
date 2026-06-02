# Brow Studio API

Бекенд для сайта студии аппаратного восстановления бровей, коррекции и ламинирования.

## 🚀 Быстрый старт

```bash
# Установить зависимости
npm install

# Создать базу и заполнить тестовыми данными
npm run db:push
npm run db:seed

# Запустить в режиме разработки
npm run dev
```

API будет доступен на `http://localhost:5000`.

## 📦 Стек

- Node.js + Express
- Prisma ORM (SQLite для разработки)
- JWT (httpOnly cookies) + bcrypt
- Helmet + rate-limit + CORS
- Nodemailer (email-верификация, сброс пароля)
- Winston (логирование)

## 🔐 API Endpoints

### Auth
| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/api/auth/register` | Регистрация |
| POST | `/api/auth/login` | Вход |
| POST | `/api/auth/logout` | Выход |
| GET | `/api/auth/verify-email?token=` | Подтверждение email |
| POST | `/api/auth/forgot-password` | Забыли пароль |
| POST | `/api/auth/reset-password` | Сброс пароля |
| POST | `/api/auth/refresh` | Обновление токена |
| GET | `/api/auth/me` | Профиль (auth) |

### Services
| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/api/services` | Все услуги с категориями |
| GET | `/api/services/:id` | Услуга по ID |

### Appointments
| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/api/appointments` | Создать запись |
| GET | `/api/appointments/my?email=&phone=` | Мои записи |

### Contacts
| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/api/contacts` | Отправить сообщение |

### Profile (требует авторизации)
| Метод | Путь | Описание |
|-------|------|----------|
| PUT | `/api/profile` | Обновить имя/телефон |
| PUT | `/api/profile/password` | Сменить пароль |

## ⚙️ Переменные окружения

Скопируйте `.env.example` в `.env` и настройте.

Название студии и цвета бренда:
- Основной фон: `#173814` (глубокий зелёный)
- Тёмный зелёный: `#1C3F1F`
- Акцент: `#F7E9CE` (кремовый)

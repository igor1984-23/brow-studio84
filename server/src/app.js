import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import { prisma } from './config/database.js';
import { logger } from './utils/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/auth.routes.js';
import servicesRoutes from './routes/services.routes.js';
import appointmentsRoutes from './routes/appointments.routes.js';
import contactsRoutes from './routes/contacts.routes.js';
import profileRoutes from './routes/profile.routes.js';

const app = express();

// Безопасность
app.use(helmet({ contentSecurityPolicy: env.isDev ? false : undefined }));
app.use(cors({
  origin: env.clientUrl,
  credentials: true,
}));

// Парсинг
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

// Rate limiting
const authLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { success: false, error: 'Слишком много запросов. Попробуйте через минуту.' },
  standardHeaders: true,
  legacyHeaders: false,
});

const generalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  message: { success: false, error: 'Слишком много запросов.' },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/services', generalLimiter, servicesRoutes);
app.use('/api/appointments', generalLimiter, appointmentsRoutes);
app.use('/api/contacts', generalLimiter, contactsRoutes);
app.use('/api/profile', generalLimiter, profileRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ success: true, data: { status: 'ok', timestamp: new Date().toISOString() } });
});

// 404
app.use((_req, res) => {
  res.status(404).json({ success: false, error: 'Маршрут не найден' });
});

// Error handler
app.use(errorHandler);

// Graceful shutdown
process.on('SIGINT', async () => {
  logger.info('🛑 Завершение работы...');
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  logger.info('🛑 Завершение работы...');
  await prisma.$disconnect();
  process.exit(0);
});

app.listen(env.port, () => {
  logger.info(`🚀 Brow Studio API запущен на http://localhost:${env.port}`);
  logger.info(`🌐 Разрешённый origin: ${env.clientUrl}`);
  logger.info(`📦 База данных: SQLite (${env.databaseUrl})`);
});

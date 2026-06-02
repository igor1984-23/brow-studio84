import { logger } from '../utils/logger.js';

export function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : 'Внутренняя ошибка сервера';

  if (statusCode === 500) {
    logger.error(`[${req.method}] ${req.path} — ${err.message}`, {
      stack: err.stack,
      body: req.body ? JSON.stringify(req.body).slice(0, 200) : undefined,
    });
  }

  res.status(statusCode).json({
    success: false,
    error: message,
    ...(env.isDev && statusCode === 500 ? { stack: err.stack } : {}),
  });
}

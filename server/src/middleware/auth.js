import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AuthError } from '../utils/AppError.js';
import { prisma } from '../config/database.js';

export async function auth(req, res, next) {
  try {
    const token = req.cookies?.accessToken;
    if (!token) throw new AuthError('Требуется авторизация');

    const decoded = jwt.verify(token, env.jwt.secret);
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
    if (!user) throw new AuthError('Пользователь не найден');

    req.user = user;
    next();
  } catch (err) {
    if (err instanceof AuthError) {
      return next(err);
    }
    if (err.name === 'TokenExpiredError') {
      return next(new AuthError('Срок действия токена истёк'));
    }
    next(new AuthError('Недействительный токен'));
  }
}

export function optionalAuth(req, _res, next) {
  const token = req.cookies?.accessToken;
  if (!token) return next();

  try {
    const decoded = jwt.verify(token, env.jwt.secret);
    prisma.user.findUnique({ where: { id: decoded.userId } }).then((user) => {
      req.user = user || undefined;
      next();
    }).catch(() => next());
  } catch {
    next();
  }
}

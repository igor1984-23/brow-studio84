import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { env } from '../config/env.js';
import { prisma } from '../config/database.js';
import { AuthError, ValidationError } from '../utils/AppError.js';
import { sendVerificationEmail, sendPasswordResetEmail } from './mail.service.js';

const SALT_ROUNDS = 12;

function generateTokens(userId) {
  const accessToken = jwt.sign({ userId }, env.jwt.secret, {
    expiresIn: env.jwt.accessExpires,
  });
  const refreshToken = jwt.sign({ userId }, env.jwt.refreshSecret, {
    expiresIn: env.jwt.refreshExpires,
  });
  return { accessToken, refreshToken };
}

function sanitizeUser(user) {
  const { passwordHash, emailVerificationToken, resetPasswordToken, resetPasswordExpires, ...safe } = user;
  return safe;
}

export async function register({ email, password, name, phone }) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new ValidationError('Email уже зарегистрирован');

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const emailVerificationToken = uuidv4();

  const user = await prisma.user.create({
    data: { email, passwordHash, name, phone, emailVerificationToken },
  });

  await sendVerificationEmail(email, emailVerificationToken);

  return sanitizeUser(user);
}

export async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new AuthError('Неверный email или пароль');

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) throw new AuthError('Неверный email или пароль');

  const tokens = generateTokens(user.id);
  return { user: sanitizeUser(user), ...tokens };
}

export async function verifyEmail(token) {
  const user = await prisma.user.findFirst({
    where: { emailVerificationToken: token },
  });
  if (!user) throw new ValidationError('Недействительный токен верификации');

  await prisma.user.update({
    where: { id: user.id },
    data: { emailVerifiedAt: new Date(), emailVerificationToken: null },
  });

  return sanitizeUser(user);
}

export async function forgotPassword(email) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return; // Не раскрываем, существует ли email

  const resetToken = uuidv4();
  await prisma.user.update({
    where: { id: user.id },
    data: {
      resetPasswordToken: resetToken,
      resetPasswordExpires: new Date(Date.now() + 60 * 60 * 1000), // 1 час
    },
  });

  await sendPasswordResetEmail(email, resetToken);
}

export async function resetPassword({ token, password }) {
  const user = await prisma.user.findFirst({
    where: {
      resetPasswordToken: token,
      resetPasswordExpires: { gte: new Date() },
    },
  });
  if (!user) throw new ValidationError('Недействительный или истёкший токен сброса');

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash, resetPasswordToken: null, resetPasswordExpires: null },
  });
}

export async function refreshAccessToken(refreshToken) {
  try {
    const decoded = jwt.verify(refreshToken, env.jwt.refreshSecret);
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
    if (!user) throw new AuthError('Пользователь не найден');

    const tokens = generateTokens(user.id);
    return { user: sanitizeUser(user), ...tokens };
  } catch (err) {
    if (err instanceof AuthError) throw err;
    throw new AuthError('Недействительный refresh токен');
  }
}

export async function getProfile(userId) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new AuthError('Пользователь не найден');
  return sanitizeUser(user);
}

export async function updateProfile(userId, { name, phone }) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { name, phone },
  });
  return sanitizeUser(user);
}

export async function changePassword(userId, { currentPassword, newPassword }) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new AuthError('Пользователь не найден');

  const valid = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!valid) throw new ValidationError('Неверный текущий пароль');

  const passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS);
  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash },
  });
}

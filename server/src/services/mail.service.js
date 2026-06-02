import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;

  if (env.smtp.user && env.smtp.pass) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.port === 465,
      auth: { user: env.smtp.user, pass: env.smtp.pass },
    });
  } else {
    // Dev mode: логируем, но не шлём реально
    transporter = {
      sendMail: async (mail) => {
        logger.info(`[DEV MAIL] To: ${mail.to} | Subject: ${mail.subject}`);
        logger.info(`[DEV MAIL] Body preview: ${mail.html?.slice(0, 200)}...`);
      },
    };
  }

  return transporter;
}

export async function sendVerificationEmail(email, token) {
  const url = `${env.clientUrl}/verify-email?token=${token}`;
  const transporter = getTransporter();

  await transporter.sendMail({
    from: `"Brow Studio" <${env.smtp.user || 'noreply@browstudio.local'}>`,
    to: email,
    subject: 'Подтверждение email — Brow Studio',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; background: #173814; color: #F7E9CE; padding: 40px; border-radius: 12px;">
        <h1 style="color: #F7E9CE; font-size: 24px; margin-bottom: 16px;">Добро пожаловать в Brow Studio!</h1>
        <p style="font-size: 16px; line-height: 1.5; margin-bottom: 24px;">
          Спасибо за регистрацию. Для подтверждения email нажмите на кнопку ниже:
        </p>
        <a href="${url}" style="display: inline-block; background: #F7E9CE; color: #173814; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px;">
          Подтвердить email
        </a>
        <p style="margin-top: 24px; font-size: 14px; opacity: 0.8;">
          Если вы не регистрировались на сайте, просто проигнорируйте это письмо.
        </p>
      </div>
    `,
  });

  logger.info(`Verification email sent to ${email}`);
}

export async function sendPasswordResetEmail(email, token) {
  const url = `${env.clientUrl}/reset-password?token=${token}`;
  const transporter = getTransporter();

  await transporter.sendMail({
    from: `"Brow Studio" <${env.smtp.user || 'noreply@browstudio.local'}>`,
    to: email,
    subject: 'Сброс пароля — Brow Studio',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; background: #173814; color: #F7E9CE; padding: 40px; border-radius: 12px;">
        <h1 style="color: #F7E9CE; font-size: 24px; margin-bottom: 16px;">Сброс пароля</h1>
        <p style="font-size: 16px; line-height: 1.5; margin-bottom: 24px;">
          Для сброса пароля нажмите на кнопку ниже. Ссылка действительна 1 час.
        </p>
        <a href="${url}" style="display: inline-block; background: #F7E9CE; color: #173814; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px;">
          Сбросить пароль
        </a>
        <p style="margin-top: 24px; font-size: 14px; opacity: 0.8;">
          Если вы не запрашивали сброс пароля, просто проигнорируйте это письмо.
        </p>
      </div>
    `,
  });

  logger.info(`Password reset email sent to ${email}`);
}

import { Router } from 'express';
import { body, query } from 'express-validator';
import * as authController from '../controllers/auth.controller.js';
import { validate } from '../middleware/validate.js';
import { auth } from '../middleware/auth.js';

const router = Router();

router.post(
  '/register',
  [
    body('email').isEmail().withMessage('Некорректный email'),
    body('password').isLength({ min: 8 }).withMessage('Пароль должен быть не менее 8 символов'),
    body('name').trim().notEmpty().withMessage('Имя обязательно'),
    body('phone').optional().trim(),
    validate,
  ],
  authController.register
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Некорректный email'),
    body('password').notEmpty().withMessage('Пароль обязателен'),
    validate,
  ],
  authController.login
);

router.post('/logout', authController.logout);
router.get('/verify-email', [query('token').notEmpty().withMessage('Токен обязателен'), validate], authController.verifyEmail);

router.post(
  '/forgot-password',
  [body('email').isEmail().withMessage('Некорректный email'), validate],
  authController.forgotPassword
);

router.post(
  '/reset-password',
  [
    body('token').notEmpty().withMessage('Токен обязателен'),
    body('password').isLength({ min: 8 }).withMessage('Пароль должен быть не менее 8 символов'),
    validate,
  ],
  authController.resetPassword
);

router.post('/refresh', authController.refresh);
router.get('/me', auth, authController.me);

export default router;

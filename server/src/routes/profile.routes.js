import { Router } from 'express';
import { body } from 'express-validator';
import * as profileController from '../controllers/profile.controller.js';
import { validate } from '../middleware/validate.js';
import { auth } from '../middleware/auth.js';

const router = Router();

router.use(auth);

router.put(
  '/',
  [
    body('name').optional().trim().notEmpty().withMessage('Имя не может быть пустым'),
    body('phone').optional().trim(),
    validate,
  ],
  profileController.updateProfile
);

router.put(
  '/password',
  [
    body('currentPassword').notEmpty().withMessage('Текущий пароль обязателен'),
    body('newPassword').isLength({ min: 8 }).withMessage('Новый пароль должен быть не менее 8 символов'),
    validate,
  ],
  profileController.changePassword
);

export default router;

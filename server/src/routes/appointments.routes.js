import { Router } from 'express';
import { body, query } from 'express-validator';
import * as appointmentsController from '../controllers/appointments.controller.js';
import { validate } from '../middleware/validate.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

router.post(
  '/',
  optionalAuth,
  [
    body('clientName').trim().notEmpty().withMessage('Имя обязательно'),
    body('clientPhone').trim().notEmpty().withMessage('Телефон обязателен'),
    body('clientEmail').isEmail().withMessage('Некорректный email'),
    body('date').isISO8601().withMessage('Некорректная дата'),
    body('serviceId').optional().isUUID().withMessage('Некорректный ID услуги'),
    validate,
  ],
  appointmentsController.create
);

router.get(
  '/my',
  [
    query('email').optional().isEmail().withMessage('Некорректный email'),
    query('phone').optional().trim(),
    validate,
  ],
  appointmentsController.getMy
);

export default router;

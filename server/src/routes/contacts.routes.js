import { Router } from 'express';
import { body } from 'express-validator';
import * as contactsController from '../controllers/contacts.controller.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Имя обязательно'),
    body('email').isEmail().withMessage('Некорректный email'),
    body('message').trim().notEmpty().withMessage('Сообщение обязательно'),
    body('phone').optional().trim(),
    validate,
  ],
  contactsController.create
);

export default router;

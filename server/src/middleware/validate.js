import { validationResult } from 'express-validator';
import { ValidationError } from '../utils/AppError.js';

export function validate(req, _res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors.array().map((e) => e.msg).join('; ');
    return next(new ValidationError(message));
  }
  next();
}

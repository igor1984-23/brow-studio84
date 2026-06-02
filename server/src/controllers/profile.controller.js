import * as authService from '../services/auth.service.js';

export async function updateProfile(req, res, next) {
  try {
    const user = await authService.updateProfile(req.user.id, req.body);
    res.json({ success: true, data: { user } });
  } catch (err) {
    next(err);
  }
}

export async function changePassword(req, res, next) {
  try {
    await authService.changePassword(req.user.id, req.body);
    res.json({ success: true, data: { message: 'Пароль успешно изменён' } });
  } catch (err) {
    next(err);
  }
}

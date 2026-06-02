import * as serviceService from '../services/appointment.service.js';

export async function getAll(req, res, next) {
  try {
    const categories = await serviceService.getAllServices();
    res.json({ success: true, data: { categories } });
  } catch (err) {
    next(err);
  }
}

export async function getOne(req, res, next) {
  try {
    const service = await serviceService.getServiceById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, error: 'Услуга не найдена' });
    }
    res.json({ success: true, data: { service } });
  } catch (err) {
    next(err);
  }
}

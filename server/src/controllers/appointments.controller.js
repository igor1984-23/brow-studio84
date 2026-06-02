import { prisma } from '../config/database.js';

export async function create(req, res, next) {
  try {
    const { clientName, clientPhone, clientEmail, serviceId, date, notes } = req.body;

    const appointment = await prisma.appointment.create({
      data: {
        clientName,
        clientPhone,
        clientEmail,
        serviceId: serviceId || null,
        date: new Date(date),
        notes,
        userId: req.user?.id || null,
      },
    });

    res.status(201).json({ success: true, data: { appointment } });
  } catch (err) {
    next(err);
  }
}

export async function getMy(req, res, next) {
  try {
    const { email, phone } = req.query;

    if (!email && !phone) {
      return res.status(400).json({ success: false, error: 'Укажите email или телефон для поиска' });
    }

    const where = {};
    if (email) where.clientEmail = email;
    if (phone) where.clientPhone = phone;

    const appointments = await prisma.appointment.findMany({
      where,
      orderBy: { date: 'desc' },
      include: { user: { select: { name: true, email: true } } },
    });

    res.json({ success: true, data: { appointments } });
  } catch (err) {
    next(err);
  }
}

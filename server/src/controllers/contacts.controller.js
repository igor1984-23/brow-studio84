import { prisma } from '../config/database.js';

export async function create(req, res, next) {
  try {
    const { name, email, phone, message } = req.body;

    const contact = await prisma.contactMessage.create({
      data: { name, email, phone, message },
    });

    res.status(201).json({ success: true, data: { contact } });
  } catch (err) {
    next(err);
  }
}

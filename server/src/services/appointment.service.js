import { prisma } from '../config/database.js';

export async function getAllServices() {
  const categories = await prisma.serviceCategory.findMany({
    orderBy: { sortOrder: 'asc' },
    include: {
      services: {
        where: { isActive: true },
        orderBy: { createdAt: 'asc' },
      },
    },
  });
  return categories;
}

export async function getServiceById(id) {
  return prisma.service.findUnique({
    where: { id },
    include: { category: true },
  });
}

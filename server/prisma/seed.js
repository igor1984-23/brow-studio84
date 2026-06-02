import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const categories = [
  {
    name: 'Коррекция бровей',
    description: 'Профессиональная коррекция формы бровей',
    sortOrder: 1,
    services: [
      { name: 'Коррекция бровей пинцетом', description: 'Точная коррекция формы пинцетом', price: 800, duration: 30 },
      { name: 'Коррекция бровей воском', description: 'Быстрая коррекция воском', price: 1000, duration: 20 },
      { name: 'Коррекция бровей нитью', description: 'Деликатная коррекция нитью (традиционная методика)', price: 900, duration: 25 },
    ],
  },
  {
    name: 'Ламинирование',
    description: 'Ламинирование бровей и ресниц',
    sortOrder: 2,
    services: [
      { name: 'Ламинирование бровей', description: 'Придание формы, цвета и укладка на 4-6 недель', price: 2500, duration: 60 },
      { name: 'Ламинирование ресниц', description: 'Подкручивание и фиксация ресниц на 4-6 недель', price: 2200, duration: 50 },
      { name: 'Ламинирование бровей + ресниц', description: 'Комплексная процедура для выразительного взгляда', price: 4200, duration: 90 },
    ],
  },
  {
    name: 'Восстановление',
    description: 'Восстановление и укрепление бровей и ресниц',
    sortOrder: 3,
    services: [
      { name: 'Восстановление бровей маслами', description: 'Курс масляного восстановления для ослабленных бровей', price: 1500, duration: 40 },
      { name: 'Восстановление бровей сывороткой', description: 'Интенсивное восстановление профессиональной сывороткой', price: 2000, duration: 45 },
      { name: 'Комплексное восстановление', description: 'Полный курс: сыворотка + масла + массаж', price: 3000, duration: 70 },
    ],
  },
  {
    name: 'Окрашивание',
    description: 'Окрашивание бровей и ресниц',
    sortOrder: 4,
    services: [
      { name: 'Окрашивание бровей краской', description: 'Стойкое окрашивание профессиональной краской', price: 700, duration: 20 },
      { name: 'Окрашивание бровей хной', description: 'Натуральное окрашивание хной с эффектом татуажа', price: 1200, duration: 30 },
      { name: 'Окрашивание ресниц', description: 'Безопасное окрашивание ресниц', price: 600, duration: 20 },
    ],
  },
];

async function main() {
  console.log('🌱 Начинаем заполнение базы данных...');

  for (const cat of categories) {
    const category = await prisma.serviceCategory.create({
      data: {
        name: cat.name,
        description: cat.description,
        sortOrder: cat.sortOrder,
      },
    });

    console.log(`  ✅ Категория: ${cat.name}`);

    for (const svc of cat.services) {
      await prisma.service.create({
        data: {
          categoryId: category.id,
          name: svc.name,
          description: svc.description,
          price: svc.price,
          duration: svc.duration,
        },
      });
      console.log(`    — ${svc.name} (${svc.price} ₽, ${svc.duration} мин)`);
    }
  }

  console.log('🎉 База данных заполнена!');
}

main()
  .catch((e) => {
    console.error('❌ Ошибка при заполнении БД:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

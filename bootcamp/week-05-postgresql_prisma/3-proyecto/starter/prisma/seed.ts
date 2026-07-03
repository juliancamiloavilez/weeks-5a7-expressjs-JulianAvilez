import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Iniciando seed...');

  await prisma.maquina.deleteMany();
  await prisma.categoria.deleteMany();

  const clasicos = await prisma.categoria.create({
    data: { nombre: 'Clásicos', descripcion: 'Máquinas arcade clásicas de los 80s (Pac-Man, Space Invaders, Donkey Kong)' },
  });

  const lucha = await prisma.categoria.create({
    data: { nombre: 'Lucha', descripcion: 'Juegos de peleas como Street Fighter y Mortal Kombat' },
  });

  const carreras = await prisma.categoria.create({
    data: { nombre: 'Carreras', descripcion: 'Juegos de carreras arcade como Out Run y Daytona USA' },
  });

  const maquinas = [
    { nombre: 'Pac-Man', fabricante: 'Namco', año: 1980, precioFicha: 0.25, estado: 'activa', categoriaId: clasicos.id },
    { nombre: 'Space Invaders', fabricante: 'Taito', año: 1978, precioFicha: 0.25, estado: 'activa', categoriaId: clasicos.id },
    { nombre: 'Donkey Kong', fabricante: 'Nintendo', año: 1981, precioFicha: 0.25, estado: 'activa', categoriaId: clasicos.id },
    { nombre: 'Street Fighter II', fabricante: 'Capcom', año: 1991, precioFicha: 0.50, estado: 'activa', categoriaId: lucha.id },
    { nombre: 'Mortal Kombat II', fabricante: 'Midway', año: 1993, precioFicha: 0.50, estado: 'activa', categoriaId: lucha.id },
    { nombre: 'Out Run', fabricante: 'Sega', año: 1986, precioFicha: 0.50, estado: 'activa', categoriaId: carreras.id },
  ];

  const result = await prisma.maquina.createMany({ data: maquinas });
  console.log(`✅ ${result.count} máquinas creadas`);
}

main()
  .catch((err: unknown) => {
    console.error('❌ Error en seed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

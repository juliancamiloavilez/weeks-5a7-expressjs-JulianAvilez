import 'dotenv/config';
import { connectDB, disconnectDB } from './lib/mongoose';
import { Categoria } from './models/categoria.model';
import { Maquina } from './models/maquina.model';

async function seed(): Promise<void> {
  await connectDB();

  await Maquina.deleteMany({});
  await Categoria.deleteMany({});
  console.log('Collections cleared');

  const [accion, lucha, plataformas, deportes] = await Categoria.insertMany([
    { name: 'Acción', description: 'Juegos de acción y disparos' },
    { name: 'Lucha', description: 'Juegos de combate cuerpo a cuerpo' },
    { name: 'Plataformas', description: 'Juegos de plataformas y saltos' },
    { name: 'Deportes', description: 'Simuladores deportivos' },
  ]);
  console.log('Categorías insertadas');

  await Maquina.insertMany([
    {
      name: 'Street Fighter II',
      fabricante: 'Capcom',
      año: 1991,
      precioFicha: 0.50,
      estado: 'activa',
      categoria: lucha._id,
    },
    {
      name: 'Pac-Man',
      fabricante: 'Namco',
      año: 1980,
      precioFicha: 0.25,
      estado: 'activa',
      categoria: accion._id,
    },
    {
      name: 'Super Mario Bros',
      fabricante: 'Nintendo',
      año: 1985,
      precioFicha: 0.50,
      estado: 'activa',
      categoria: plataformas._id,
    },
    {
      name: 'Mortal Kombat II',
      fabricante: 'Midway',
      año: 1993,
      precioFicha: 1.00,
      estado: 'mantenimiento',
      categoria: lucha._id,
    },
    {
      name: 'FIFA 98',
      fabricante: 'EA Sports',
      año: 1997,
      precioFicha: 0.50,
      estado: 'activa',
      categoria: deportes._id,
    },
    {
      name: 'Donkey Kong',
      fabricante: 'Nintendo',
      año: 1981,
      precioFicha: 0.25,
      estado: 'fuera_de_servicio',
      categoria: plataformas._id,
    },
  ]);
  console.log('Máquinas insertadas');

  console.log('Seed completado exitosamente');
  await disconnectDB();
}

seed().catch((err: unknown) => {
  console.error('Seed falló:', err);
  process.exit(1);
});

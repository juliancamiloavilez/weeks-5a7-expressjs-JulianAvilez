import { prisma } from '../lib/prisma';
import { Prisma } from '@prisma/client';
import { AppError } from '../errors/AppError';
import type { CreateMaquinaDto, UpdateMaquinaDto } from '../schemas/maquinas.schema';

export async function findAll(page: number, limit: number) {
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    prisma.maquina.findMany({
      skip,
      take: limit,
      include: { categoria: true },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.maquina.count(),
  ]);

  return { data, total, page, limit };
}

export async function findById(id: number) {
  return prisma.maquina.findUnique({
    where: { id },
    include: { categoria: true },
  });
}

export async function create(data: CreateMaquinaDto) {
  try {
    return await prisma.maquina.create({ data, include: { categoria: true } });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
      throw new AppError(409, 'Ya existe una máquina con ese valor único');
    }
    throw err;
  }
}

export async function update(id: number, data: UpdateMaquinaDto) {
  try {
    return await prisma.maquina.update({
      where: { id },
      data,
      include: { categoria: true },
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
      throw new AppError(404, 'Máquina no encontrada');
    }
    throw err;
  }
}

export async function remove(id: number) {
  try {
    await prisma.maquina.delete({ where: { id } });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
      throw new AppError(404, 'Máquina no encontrada');
    }
    throw err;
  }
}

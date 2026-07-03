import { MongoServerError } from 'mongodb';
import mongoose from 'mongoose';
import { Maquina } from '../models/maquina.model';
import { AppError } from '../errors/AppError';
import type { CreateMaquinaDto, UpdateMaquinaDto } from '../schemas/maquina.schema';

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

export async function findAll(
  page: number,
  limit: number,
  search?: string,
): Promise<PaginatedResult<unknown>> {
  const skip = (page - 1) * limit;
  const filter = search ? { name: { $regex: search, $options: 'i' } } : {};
  const [data, total] = await Promise.all([
    Maquina.find(filter)
      .populate('categoria')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Maquina.countDocuments(filter),
  ]);
  return { data, total, page, totalPages: Math.ceil(total / limit) };
}

export async function findById(id: string): Promise<unknown> {
  try {
    const doc = await Maquina.findById(id).populate('categoria').lean();
    if (!doc) throw new AppError(404, 'Máquina no encontrada');
    return doc;
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID inválido');
    }
    throw err;
  }
}

export async function create(dto: CreateMaquinaDto): Promise<unknown> {
  try {
    const doc = await Maquina.create(dto);
    return doc.toJSON();
  } catch (err) {
    if (err instanceof MongoServerError && err.code === 11000) {
      throw new AppError(409, 'Ya existe una máquina con esos datos');
    }
    throw err;
  }
}

export async function update(id: string, dto: UpdateMaquinaDto): Promise<unknown> {
  try {
    const doc = await Maquina.findByIdAndUpdate(id, dto, {
      new: true,
      runValidators: true,
    })
      .populate('categoria')
      .lean();
    if (!doc) throw new AppError(404, 'Máquina no encontrada');
    return doc;
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID inválido');
    }
    if (err instanceof MongoServerError && err.code === 11000) {
      throw new AppError(409, 'Ya existe una máquina con esos datos');
    }
    throw err;
  }
}

export async function remove(id: string): Promise<void> {
  try {
    const doc = await Maquina.findByIdAndDelete(id);
    if (!doc) throw new AppError(404, 'Máquina no encontrada');
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID inválido');
    }
    throw err;
  }
}

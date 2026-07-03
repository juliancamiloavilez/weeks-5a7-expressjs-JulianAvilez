import { MongoServerError } from 'mongodb';
import mongoose from 'mongoose';
import { Categoria } from '../models/categoria.model';
import { AppError } from '../errors/AppError';
import type { CreateCategoriaDto, UpdateCategoriaDto } from '../schemas/categoria.schema';

export async function findAll(): Promise<unknown[]> {
  return Categoria.find().sort({ name: 1 }).lean();
}

export async function findById(id: string): Promise<unknown> {
  try {
    const doc = await Categoria.findById(id).lean();
    if (!doc) throw new AppError(404, 'Categoría no encontrada');
    return doc;
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID inválido');
    }
    throw err;
  }
}

export async function create(dto: CreateCategoriaDto): Promise<unknown> {
  try {
    const doc = await Categoria.create(dto);
    return doc.toJSON();
  } catch (err) {
    if (err instanceof MongoServerError && err.code === 11000) {
      throw new AppError(409, 'Ya existe una categoría con ese nombre');
    }
    throw err;
  }
}

export async function update(id: string, dto: UpdateCategoriaDto): Promise<unknown> {
  try {
    const doc = await Categoria.findByIdAndUpdate(id, dto, {
      new: true,
      runValidators: true,
    }).lean();
    if (!doc) throw new AppError(404, 'Categoría no encontrada');
    return doc;
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID inválido');
    }
    if (err instanceof MongoServerError && err.code === 11000) {
      throw new AppError(409, 'Ya existe una categoría con ese nombre');
    }
    throw err;
  }
}

export async function remove(id: string): Promise<void> {
  try {
    const doc = await Categoria.findByIdAndDelete(id);
    if (!doc) throw new AppError(404, 'Categoría no encontrada');
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID inválido');
    }
    throw err;
  }
}

import { Request, Response, NextFunction } from 'express';
import * as service from '../services/categoria.service';
import {
  createCategoriaSchema,
  updateCategoriaSchema,
} from '../schemas/categoria.schema';
import { objectIdSchema } from '../schemas/maquina.schema';

export async function getAll(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const items = await service.getAll();
    res.json(items);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = objectIdSchema.parse(req.params['id']);
    const item = await service.getById(id);
    res.json(item);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = createCategoriaSchema.parse(req.body);
    const item = await service.createCategoria(dto);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = objectIdSchema.parse(req.params['id']);
    const dto = updateCategoriaSchema.parse(req.body);
    const item = await service.updateCategoria(id, dto);
    res.json(item);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = objectIdSchema.parse(req.params['id']);
    await service.deleteCategoria(id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

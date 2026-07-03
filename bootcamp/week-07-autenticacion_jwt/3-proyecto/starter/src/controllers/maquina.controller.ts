import { Request, Response, NextFunction } from 'express';
import * as maquinaService from '../services/maquina.service';
import { createMaquinaSchema, updateMaquinaSchema } from '../schemas/maquina.schema';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const maquinas = await maquinaService.getAll();
    res.json(maquinas);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const maquina = await maquinaService.getById(req.params.id);
    res.json(maquina);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = createMaquinaSchema.parse(req.body);
    const userId = req.user!.sub;
    const maquina = await maquinaService.create(dto, userId);
    res.status(201).json(maquina);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = updateMaquinaSchema.parse(req.body);
    const maquina = await maquinaService.update(req.params.id, dto);
    res.json(maquina);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await maquinaService.remove(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

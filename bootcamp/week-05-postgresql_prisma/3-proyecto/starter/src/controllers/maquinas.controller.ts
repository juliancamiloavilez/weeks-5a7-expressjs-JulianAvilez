import type { Request, Response, NextFunction } from 'express';
import * as maquinasService from '../services/maquinas.service';
import { createMaquinaSchema, updateMaquinaSchema } from '../schemas/maquinas.schema';

export async function getAll(req: Request, res: Response, next: NextFunction) {
  try {
    const page = Math.max(1, Math.floor(Number(req.query['page']) || 1));
    const limit = Math.min(100, Math.max(1, Math.floor(Number(req.query['limit']) || 10)));

    const result = await maquinasService.listMaquinas(page, limit);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params['id']);
    const maquina = await maquinasService.getMaquina(id);
    res.json(maquina);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = createMaquinaSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ status: 'error', message: parsed.error.issues });
      return;
    }
    const maquina = await maquinasService.createMaquina(parsed.data);
    res.status(201).json(maquina);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params['id']);
    const parsed = updateMaquinaSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ status: 'error', message: parsed.error.issues });
      return;
    }
    const maquina = await maquinasService.updateMaquina(id, parsed.data);
    res.json(maquina);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params['id']);
    await maquinasService.deleteMaquina(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

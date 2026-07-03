import * as maquinasRepo from '../repositories/maquinas.repository';
import { AppError } from '../errors/AppError';
import type { CreateMaquinaDto, UpdateMaquinaDto } from '../schemas/maquinas.schema';

export async function listMaquinas(page: number, limit: number) {
  return maquinasRepo.findAll(page, limit);
}

export async function getMaquina(id: number) {
  const maquina = await maquinasRepo.findById(id);
  if (!maquina) {
    throw new AppError(404, 'Máquina no encontrada');
  }
  return maquina;
}

export async function createMaquina(data: CreateMaquinaDto) {
  return maquinasRepo.create(data);
}

export async function updateMaquina(id: number, data: UpdateMaquinaDto) {
  return maquinasRepo.update(id, data);
}

export async function deleteMaquina(id: number) {
  return maquinasRepo.remove(id);
}

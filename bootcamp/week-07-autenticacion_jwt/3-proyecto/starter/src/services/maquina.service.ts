import { IMaquina } from '../models/maquina.model';
import * as maquinaRepository from '../repositories/maquina.repository';
import { CreateMaquinaDto, UpdateMaquinaDto } from '../schemas/maquina.schema';
import { AppError } from '../errors/AppError';

export async function getAll(): Promise<IMaquina[]> {
  return maquinaRepository.findAll();
}

export async function getById(id: string): Promise<IMaquina> {
  const maquina = await maquinaRepository.findById(id);
  if (!maquina) {
    throw new AppError(404, 'Máquina no encontrada');
  }
  return maquina;
}

export async function create(
  dto: CreateMaquinaDto,
  userId: string
): Promise<IMaquina> {
  return maquinaRepository.create({ ...dto, createdBy: userId as any });
}

export async function update(
  id: string,
  dto: UpdateMaquinaDto
): Promise<IMaquina> {
  await getById(id);
  const updated = await maquinaRepository.updateById(id, dto);
  return updated!;
}

export async function remove(id: string): Promise<void> {
  const deleted = await maquinaRepository.deleteById(id);
  if (!deleted) {
    throw new AppError(404, 'Máquina no encontrada');
  }
}

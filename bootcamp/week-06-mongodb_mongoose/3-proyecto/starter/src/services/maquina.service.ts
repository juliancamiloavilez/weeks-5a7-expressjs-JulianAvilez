import * as repo from '../repositories/maquina.repository';
import type { CreateMaquinaDto, UpdateMaquinaDto } from '../schemas/maquina.schema';

export async function getAll(page: number, limit: number, search?: string) {
  return repo.findAll(page, limit, search);
}

export async function getById(id: string) {
  return repo.findById(id);
}

export async function createMaquina(dto: CreateMaquinaDto) {
  return repo.create(dto);
}

export async function updateMaquina(id: string, dto: UpdateMaquinaDto) {
  return repo.update(id, dto);
}

export async function deleteMaquina(id: string) {
  return repo.remove(id);
}

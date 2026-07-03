import * as repo from '../repositories/categoria.repository';
import type { CreateCategoriaDto, UpdateCategoriaDto } from '../schemas/categoria.schema';

export async function getAll() {
  return repo.findAll();
}

export async function getById(id: string) {
  return repo.findById(id);
}

export async function createCategoria(dto: CreateCategoriaDto) {
  return repo.create(dto);
}

export async function updateCategoria(id: string, dto: UpdateCategoriaDto) {
  return repo.update(id, dto);
}

export async function deleteCategoria(id: string) {
  return repo.remove(id);
}

import { MaquinaModel, IMaquina } from '../models/maquina.model';
import { CreateMaquinaDto, UpdateMaquinaDto } from '../schemas/maquina.schema';

export async function findAll(): Promise<IMaquina[]> {
  return MaquinaModel.find().sort({ createdAt: -1 });
}

export async function findById(id: string): Promise<IMaquina | null> {
  return MaquinaModel.findById(id);
}

export async function create(data: CreateMaquinaDto): Promise<IMaquina> {
  return MaquinaModel.create(data);
}

export async function updateById(
  id: string,
  data: UpdateMaquinaDto
): Promise<IMaquina | null> {
  return MaquinaModel.findByIdAndUpdate(id, data, { new: true, runValidators: true });
}

export async function deleteById(id: string): Promise<boolean> {
  const result = await MaquinaModel.findByIdAndDelete(id);
  return result !== null;
}

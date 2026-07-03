import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const objectIdSchema = z.string().regex(objectIdRegex, 'ID inválido');

export const createMaquinaSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(150),
  fabricante: z.string().max(100).optional(),
  año: z.number().int().min(1970).max(2030).optional(),
  precioFicha: z.number().min(0).default(0.50),
  estado: z.enum(['activa', 'mantenimiento', 'fuera_de_servicio']).default('activa'),
  categoria: z.string().regex(objectIdRegex, 'ID de categoría inválido'),
});

export const updateMaquinaSchema = createMaquinaSchema.partial();

export type CreateMaquinaDto = z.infer<typeof createMaquinaSchema>;
export type UpdateMaquinaDto = z.infer<typeof updateMaquinaSchema>;

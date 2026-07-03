import { z } from 'zod';

export const createMaquinaSchema = z.object({
  nombre: z.string().min(1, 'El nombre es requerido').max(150),
  fabricante: z.string().max(100).optional(),
  año: z.number().int().min(1970).max(2030).optional(),
  precioFicha: z.number().min(0, 'El precio debe ser mayor o igual a 0').default(0.50),
  estado: z.enum(['activa', 'mantenimiento', 'fuera_de_servicio']).default('activa'),
});

export const updateMaquinaSchema = createMaquinaSchema.partial();

export type CreateMaquinaDto = z.infer<typeof createMaquinaSchema>;
export type UpdateMaquinaDto = z.infer<typeof updateMaquinaSchema>;

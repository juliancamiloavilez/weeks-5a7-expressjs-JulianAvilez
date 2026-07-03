import { Schema, model, Types } from 'mongoose';

export interface IMaquina {
  name: string;
  fabricante?: string;
  año?: number;
  precioFicha: number;
  estado: 'activa' | 'mantenimiento' | 'fuera_de_servicio';
  categoria: Types.ObjectId;
}

const maquinaSchema = new Schema<IMaquina>(
  {
    name: {
      type: String,
      required: [true, 'El nombre es requerido'],
      trim: true,
      maxlength: 150,
    },
    fabricante: {
      type: String,
      trim: true,
      maxlength: 100,
    },
    año: {
      type: Number,
      min: 1970,
      max: 2030,
    },
    precioFicha: {
      type: Number,
      required: true,
      min: 0,
      default: 0.50,
    },
    estado: {
      type: String,
      enum: ['activa', 'mantenimiento', 'fuera_de_servicio'],
      default: 'activa',
    },
    categoria: {
      type: Schema.Types.ObjectId,
      ref: 'Categoria',
      required: [true, 'La categoría es requerida'],
    },
  },
  { timestamps: true },
);

export const Maquina = model<IMaquina>('Maquina', maquinaSchema);

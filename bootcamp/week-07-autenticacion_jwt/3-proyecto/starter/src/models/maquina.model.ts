import mongoose, { Document, Schema } from 'mongoose';

export interface IMaquina extends Document {
  nombre: string;
  fabricante?: string;
  año?: number;
  precioFicha: number;
  estado: 'activa' | 'mantenimiento' | 'fuera_de_servicio';
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const maquinaSchema = new Schema<IMaquina>(
  {
    nombre: {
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
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

export const MaquinaModel = mongoose.model<IMaquina>('Maquina', maquinaSchema);

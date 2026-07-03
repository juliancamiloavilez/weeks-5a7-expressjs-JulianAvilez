import { Schema, model } from 'mongoose';

export interface ICategoria {
  name: string;
  description?: string;
}

const categoriaSchema = new Schema<ICategoria>(
  {
    name: {
      type: String,
      required: [true, 'El nombre es requerido'],
      trim: true,
      maxlength: 100,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },
  },
  { timestamps: true },
);

export const Categoria = model<ICategoria>('Categoria', categoriaSchema);

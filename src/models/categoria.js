import mongoose, { Schema } from "mongoose";

const categoriaSchema = new Schema(
  {
    nombre: {
      type: String,
      unique: true,
      required: true,
      minLengt: 3,
      maxLenght: 100,
      trim: true,
    },
    descripcion: {
      type: String,
      minLengt: 5,
      maxLenght: 250,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);
const Categoria = mongoose.model('categoria',categoriaSchema);
export default Categoria
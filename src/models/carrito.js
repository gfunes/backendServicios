import mongoose, { Schema } from "mongoose";

const carritoSchema = new Schema(
  {
    usuario: {
      type: Schema.Types.ObjectId,
      ref: "usuario",
      required: true,
      unique: true,
    },
    items: [
      {
        servicio: {
          type: Schema.Types.ObjertId,
          ref: "servicio",
          required: true,
        },
        cantidad: {
          type: Numbre,
          default: 1,
          min: 1,
        },
      },
    ],
  },
  {
    timeStamps: true,
  },
);
const Carrito = mongoose.model('carrito',carritoSchema)

export default Carrito

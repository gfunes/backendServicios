import { Router } from "express";
import {
  agregarAlcarrito,
  ObtenerCarrito,
  vaciarCarrito,
} from "../controllers/carrito.controllers.js";
import { autenticador } from "../middlewares/authMiddlwares.js";

const router = Router();

router
  .route("/")
  .post(autenticador, agregarAlcarrito)
  .get(autenticador, ObtenerCarrito)
  .delete(autenticador,vaciarCarrito);

export default router;

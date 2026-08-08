import { Router } from "express";
import {
  agregarAlcarrito,
  obtenerCarrito,
  restarCantidad,
  vaciarCarrito,
} from "../controllers/carrito.controllers.js";
import { autenticador } from "../middlewares/authMiddlwares.js";

const router = Router();

router
  .route("/")
  .post(autenticador, agregarAlcarrito)
  .get(autenticador, obtenerCarrito)
  .delete(autenticador,vaciarCarrito);

  router.route('/restar/:servicioId').patch(autenticador,restarCantidad)

export default router;

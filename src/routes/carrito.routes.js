import { Router } from "express";
import { agregarAlcarrito } from "../controllers/carrito.controllers.js";
import { autenticador } from "../middlewares/authMiddlwares.js";

const router = Router();

router.route('/').post(autenticador,agregarAlcarrito)

export default router
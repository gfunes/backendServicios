import Servicio from "../models/servicio.js";

export const agregarAlcarrito = async (req, res) => {
  try {
    // aqui va la logica del corrito
    const { servicio, cantidad } = req.body;
    const usesID = req.user.id;
    // verificar si el servicios existe
    const servicioBuscado = await Servicio.findById(servicio);
    //console.log(servicioBuscado);
    if (!servicioBuscado) {
      return res
        .status(400)
        .json({ mensaje: "el servicio solicitado no existe" });
    }

    //res.send("enviamos algo al carrito");
    //buscar o crear el carrito
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: " Ocurrio un error al agregar un elemento  al carrito",
    });
  }
};

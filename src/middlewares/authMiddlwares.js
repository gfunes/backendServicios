import  jwt  from "jsonwebtoken";

export  const autenticador = (req, res, next) =>{
    try{
        const token= req.cookies.token;
        //hay un token ?
        if(!token){
            return res.status(401).json({mensaje:'Acceso no autorizado, no posee token'})
                }
        // verifico si token es valido
        const decoded=jwt.verify(token, process.env.JWT_SECRET)
        //guardar los datos en el request
        console.log(decoded);
        req.user = decoded ;
        next()
    }catch(error){
        console.error(error);
        res.status(403).json({mensaje: 'token invalido o expirado'})
    }
};
export const esAdmin = (req, res, next)=>
    {
    // verificar los datos del usuario si es admin o no
 if (!req.user || req.user.rol !== 'Admin'){
    return res.status(403).json({mensaje: 'Acceso Denegado: permisos insuficientes'})
 }
 next()
}

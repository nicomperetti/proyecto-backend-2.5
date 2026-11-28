export function errorMiddleware(err,req,res,next){
  if(err?.status)return res.status(err.status).json({status:'error',message:err.message});
  if(err?.code===11000)return res.status(409).json({status:'error',message:'El email ya está registrado'});
  console.error(err);
  res.status(500).json({status:'error',message:'Error interno del servidor'});
}

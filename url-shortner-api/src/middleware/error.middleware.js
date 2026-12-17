import { AppError } from "../error/app.error.js";

export function errorHandler(err, req, res, next){

  if(res.headersSent){
    return next(err);
  }

  if(err.type === "entity.parse.failed"){
    return res.status(err.status).json({
      success: false,
      message: "Invalid JSON body"
    })
  }

  if(err instanceof AppError){
    return res.status(err.status).json({
    success: false,
    message: err.message
   })
  }
  

  console.error(err);
  return res.status(500).json({
    success: false,
    message: "Internal Server Error"
  })
}
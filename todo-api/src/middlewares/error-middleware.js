import { AppError } from "../../../url-shortner-api/src/error/app.error.js";

export function errorHandler (err, req, res, next){
  console.error(err);

  if (res.headersSent){
    next(err);
    return;
  }

  if (err instanceof AppError){
   return res.status(err.status).json({
      error: err.message
    })
  }
  
  return res.status(500).json({
    error: "Internal server error"
  })
}



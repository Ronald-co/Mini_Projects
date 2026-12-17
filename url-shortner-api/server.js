import app from "./app.js";
import { ENV, envCheck } from "./src/config/env.js";
import { connectToDb } from "./src/config/db.js";



async function startServer(){
  try{
  envCheck();
  await connectToDb();
  app.listen(ENV.PORT,() => {
    console.log(`Server listening on ${ENV.PORT} ...`);
   })
  } catch (error){
    console.error(error);
    process.exit(1);
  };
}

startServer();


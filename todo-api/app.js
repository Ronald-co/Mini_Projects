import express from "express";
import todoRoutes from "./src/routes/todo-routes.js";
import { errorHandler } from "./src/middlewares/error-middleware.js";


const app = express();

app.use(express.json());

app.use("/todo", todoRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});
app.use(errorHandler);



export default app;

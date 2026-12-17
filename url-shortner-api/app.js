import express from "express";
import urlRoutes from "./src/route/url.route.js";
import redirectRoute from "./src/route/redirect.route.js";
import { errorHandler } from "./src/middleware/error.middleware.js";
import { NotFoundError } from "./src/error/app.error.js";

const app = express();

app.use(express.json());

app.use("/urls", urlRoutes);
app.use("/", redirectRoute)

app.use((req,res) => {
  throw new NotFoundError("Route not found");
})

app.use(errorHandler);



export default app;
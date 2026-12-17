import * as todoController from "../controllers/todo-controller.js";
import {Router} from "express";


const router = Router();


router.post("/", todoController.createTodo);
router.get("/", todoController.readTodo);
router.get("/:id", todoController.getById);
router.delete("/:id", todoController.deleteTodo);
router.put("/:id", todoController.updateTodo);

export default router;
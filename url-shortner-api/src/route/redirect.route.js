import { Router } from "express";
import * as urlController from "../controller/url.controller.js";


const router = Router();

router.get("/:shortCode", urlController.redirect);


export default router;
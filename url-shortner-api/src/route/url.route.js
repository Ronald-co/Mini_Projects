import { Router } from "express";
import * as urlController from "../controller/url.controller.js";


const router = Router();

router.post("/", urlController.createShortUrl);


export default router;
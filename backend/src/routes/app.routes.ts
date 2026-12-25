import { Router } from "express";
import { getAppInfoController } from "../controllers/app.controller.js";
const router = Router();
router.get("/",getAppInfoController);
export default router;
import {Router} from "express";
import {  getRuntimeDiagnostics } from "../controllers/runtime.controller.js";

const router = Router();

router.get("/",getRuntimeDiagnostics);

export default router;
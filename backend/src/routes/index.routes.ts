import { Router } from "express";

import appRoutes from "../routes/app.routes.js";

import userRoutes from "../modules/user/user.routes.js";

const router = Router();

router.use("/info", appRoutes);

router.use("/users", userRoutes);

export default router;
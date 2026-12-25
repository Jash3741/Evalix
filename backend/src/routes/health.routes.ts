import { Router } from "express";

const router = Router();

router.get("/", (req,res) => {
    return res.json({
        success: true,
        message: "Evalix API Is Running",
        data:{
            status: "healthy",
            uptime: process.uptime(),
            timestamp: new Date().toISOString(),
        },
    });
});
export default router;
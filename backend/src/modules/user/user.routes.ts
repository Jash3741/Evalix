import { Router } from "express";
import { createUserSchema } from "../../validators/user.validator.js";
import { validate } from "../../middlewares/validate.middleware.js";
const router = Router();
router.post("/",validate(createUserSchema),(req,res)=>{
    res.status(201).json({
        success:true,
        message:"User input validated",
        data:req.body,
    });
})

export default router;
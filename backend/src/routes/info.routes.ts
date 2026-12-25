import {Router} from "express";

const router = Router();

router.get("/",(req,res)=>{
    return res.json({
        success:true,
        data:{
            name:"Evalix",
            version:"0.1.0",
            description:"Technical assessment platform"
        }
    });
})

export default router;
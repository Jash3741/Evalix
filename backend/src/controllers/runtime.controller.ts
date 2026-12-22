import { Request,Response, NextFunction } from "express";
import { ApiResponse } from "../types/api.types.js";
import { RuntimeInfo } from "../types/runtime.types.js";
import {getRuntimeInfo} from "../services/runtime.service.js";
import { createSuccessResponse } from "../utils/api-response.js";
export function getRuntimeDiagnostics(
    _req:Request,res:Response,next:NextFunction):void{
    try{
        const runtimeInfo = getRuntimeInfo();
        res.status(200).json(createSuccessResponse("Runtime Diagnostics Retrived",runtimeInfo));
    }catch(error:unknown){
        next(error);
    }
}
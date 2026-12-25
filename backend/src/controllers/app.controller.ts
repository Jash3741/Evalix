import { Request,Response } from "express";
import {getAppInfo} from "../services/app.service.js";
import { createSuccessResponse } from "../utils/api-response.js";
import type { AppInfo } from "../types/app.types.js";
import type { ApiResponse } from "../types/api.types.js";

export function getAppInfoController(_req:Request,res:Response<ApiResponse<AppInfo>>):void{
    const appInfo = getAppInfo();
    res.status(200).json(createSuccessResponse("Application information retrived.",appInfo));
}
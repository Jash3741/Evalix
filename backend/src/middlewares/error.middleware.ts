import type { ErrorRequestHandler,RequestHandler } from "express";
import { createErrorResponse } from "../utils/api-response.js";
import { AppError } from "../errors/app-error.js";
import { logger } from "../config/logger.js";
export const notFoundHandler: RequestHandler = (
    req,
    _res,
     next
)=>{
    next(new AppError(`Route ${req.method} ${req.originalUrl} not found`,404));
};

export const errorHandler: ErrorRequestHandler = (
    error:unknown,
    req,
    res,
    next,
):void => {
    if(res.headersSent){
        next(error);
        return;
    }
    if(error instanceof AppError)
    {   
       logger.warn({
        err: error,
        requestId: res.locals.requestId 
       },error.message);
       res.status(error.statusCode).json(
        createErrorResponse(error.message)
       );
       return;
    }
    logger.error({
        err:error,
        requestId:res.locals.requestId,
        method:req.method,
        path:req.originalUrl,
    },"Unexpected application error");
    res.status(500).json(
        createErrorResponse(
            "Internal server error"
        )
    );  
};

import type { ErrorRequestHandler,RequestHandler } from "express";
import { createErrorResponse } from "../utils/api-response.js";

export const notFoundHandler: RequestHandler = (
    _req,
     res
):void =>{
    res.status(404).json(createErrorResponse("Route not Found"));
};

export const errorHandler: ErrorRequestHandler = (
    error:unknown,
    _req,
    res,
    next,
):void => {
    if(res.headersSent){
        next(error);
        return;
    }
    if(error instanceof Error)
    {
        console.error(error.message);
    }
    else
    {
        console.error("Unknown Error",error);
    }
    res.status(500).json(createErrorResponse("Enternal Server Error."));
};

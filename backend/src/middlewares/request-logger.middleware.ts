import { randomUUID } from "node:crypto";
import type { Request, Response } from "express";
import { pinoHttp } from "pino-http";

import { logger } from "../config/logger.js";

export const requestLogger = pinoHttp<Request, Response>({
    logger,

    genReqId: (_req, res) => {
        const requestId = randomUUID();
        res.locals.requestId = requestId;
        return requestId;
    },

    customProps: (_req, res) => ({
        requestId: res.locals.requestId
    }),

    autoLogging: {
        ignore: (req) => req.url === "/api/health"
    }
});


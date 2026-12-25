import pino from "pino";
import { env } from "../config/env.js";
export const logger = pino({
    level: env.NODE_ENV === "production" ? "info" : "debug",
    transport:env.NODE_ENV === "development" ? {
        target:"pino-pretty",
        options:{
            colorize:true,
            translateTime:"SYS:standard"
        }
    }:undefined,
    redact:{
        paths:[
            "password",
            "passwordHash",
            "authorization",
            "req.headers.authorization",
            "token"
        ],
        censor:"[REDACTED]"
    },
    base:{
        service:"evalix-backend"
    }
});
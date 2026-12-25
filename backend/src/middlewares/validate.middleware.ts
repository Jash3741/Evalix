import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { BadRequestError } from "../errors/http-errors.js";

export function validate(
    schema: ZodType
): RequestHandler {
    return (req, _res, next) => {
        const result = schema.safeParse({
            body: req.body,
            params: req.params,
            query: req.query,
        });

        if (!result.success) {
            const message = result.error.issues
                .map((issue) => {
                    const path = issue.path.join(".");
                    return `${path}: ${issue.message}`;
                })
                .join("; ");
            next(new BadRequestError(message));
            return;
        }

        const data = result.data as {
            body?: unknown;
            params?: unknown;
            query?: unknown;
        };

        if (data.body !== undefined) {
            req.body = data.body;
        }

        if (data.params !== undefined) {
            req.params = data.params as typeof req.params;
        }

        if (data.query !== undefined) {
            req.query = data.query as typeof req.query;
        }

        next();
    };
}
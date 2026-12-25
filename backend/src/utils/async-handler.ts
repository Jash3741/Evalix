import type {
    RequestHandler
} from "express";

type AsyncController = (
    ...args: Parameters<RequestHandler>
) => Promise<unknown>;

export function asyncHandler(
    controller: AsyncController
): RequestHandler {
    return (req, res, next) => {
        Promise.resolve(
            controller(req, res, next)
        ).catch(next);
    };
}
import app from "./app.js";

import { env } from "./config/env.js";

import { logger } from "./config/logger.js";

import { connectDatabase } from "./config/database.js";

async function startServer(){
    try{
    await connectDatabase();
    const server = app.listen
    (
    env.PORT,
    () => {
        logger.info({
            port: env.PORT,
            environment: env.NODE_ENV
        }, "Evalix server started");
    }
    );
    server.on("error", (error) => {
        logger.fatal({
        err: error
     }, "HTTP server failed");
    process.exitCode = 1;
      });
    }
    catch(error)
    {
        logger.fatal(
            { err: error },
            "Application startup failed"
        );

        process.exitCode = 1;
    }
}
void startServer();

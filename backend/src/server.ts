import app from "./app.js";

import { env } from "./config/env.js";

const server = app.listen(
    env.PORT,
    () => {
        console.log(
            `Evalix server running on port ${env.PORT}`
        );

        console.log(
            `Environment: ${env.NODE_ENV}`
        );
    }
);

server.on("error", (error: Error) => {
    console.error(
        "Server startup failed:",
        error.message
    );

    process.exitCode = 1;
});
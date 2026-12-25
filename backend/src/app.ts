import express from "express";

import cors from "cors";

import { env } from "./config/env.js";


import { requestLogger } from "./middlewares/request-logger.middleware.js";

import {
    notFoundHandler,
    errorHandler
} from "./middlewares/error.middleware.js";

import routes from "./routes/index.routes.js";

const app = express();

// 1. CORS
app.use(
    cors({
        origin: env.CLIENT_URL
    })
);

// 3. Request logging
app.use(requestLogger);

// 4. Request parsing
app.use(express.json({
    limit: "100kb"
}));

// 5. API routes
app.use("/api", routes);

// 6. Development-only runtime route
if (env.NODE_ENV === "development") {
    const { default: runtimeRoutes } =
        await import("./routes/runtime.routes.js");

    app.use("/api/runtime", runtimeRoutes);
}

// 7. Unknown routes
app.use(notFoundHandler);

// 8. Centralized error handling
app.use(errorHandler);

export default app;

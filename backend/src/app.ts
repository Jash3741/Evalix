import express from "express";
import cors from "cors";

import { env } from "./config/env.js";

import appRoutes from "./routes/app.routes.js";

import {
    notFoundHandler,
    errorHandler
} from "./middlewares/error.middleware.js";
import helmet from "helmet";

const app = express();

// Remove unnecessary framework identification
app.disable("x-powered-by");

// Security-related HTTP headers
app.use(helmet());

// Cross-origin browser access
app.use(
    cors({
        origin: env.CLIENT_URL
    })
);

// Request body parsing
app.use(express.json({limit:"100kb"}));

app.use(
    express.urlencoded({
        extended:false,
        limit:"100kb",
    })
);

// API routes
// app.use("/api/v1/health", healthRoutes);

// API Info
app.use("/api/info", appRoutes);

//APP Diagnostic
// app.use("/api/runtime", runTimeRouter);

//handle unknown routes
// app.use(notFound);

//Global Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;

import mongoose from "mongoose";
import { env } from "./env.js";
import { logger } from "./logger.js";
import { error } from "node:console";

export async function connectDatabase(): Promise<void>{
    try{
        await mongoose.connect(env.MONGODB_URL);
        logger.info({
            database:mongoose.connection.name,
            host:mongoose.connection.host
        },"MongoDB Connected Successfully.");
    }
    catch(erro)
    {
        logger.fatal({
            err:error,
        },"MongoDB Connection Failed.");
        throw error;
    }
}
mongoose.connection.on("disconnected", () => {
    logger.warn("MongoDB disconnected");
});

mongoose.connection.on("reconnected", () => {
    logger.info("MongoDB reconnected");
});

mongoose.connection.on("error", (error) => {
    logger.error(
        { err: error },
        "MongoDB connection error"
    );
});
import "dotenv/config";

type Environment = "development" | "production" | "test";
interface EnvConfig {
    PORT:number;
    NODE_ENV:Environment;
    CLIENT_URL:string;
    MONGODB_URL:string;
}
function parsePort(value: string | undefined):number{
    const port = Number(value ?? "5000");
    if(!Number.isInteger(port) || port < 1 || port > 65535)
    {
        throw new Error("Invalid PORT Configuration");
    }
    return port;
}
function parseEnvironment(
    value: string | undefined
): Environment {
    const environment = value ?? "development";

    if (
        environment === "development" ||
        environment === "production" ||
        environment === "test"
    ) {
        return environment;
    }

    throw new Error("Invalid NODE_ENV configuration");
}
export const env: Readonly<EnvConfig> = {
    PORT:parsePort(process.env.PORT),
    NODE_ENV:parseEnvironment(process.env.NODE_ENV),
    CLIENT_URL:process.env.CLIENT_URL ?? "http://localhost:5173",
    MONGODB_URL:process.env.MONGODB_URL ?? "mongodb://127.0.0.1:27017/evalix",
}
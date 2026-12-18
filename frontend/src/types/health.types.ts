import type { ApiResponse } from "./api.types.ts";
export interface HealthData{
    status:"healthy";
    uptime:number;
    timestamp:string;
}
export type HealthResponse = ApiResponse<HealthData>;
export type ConnectionStatus = | "loading" | "connected" | "error";
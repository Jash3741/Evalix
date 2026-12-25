import { env } from "../config/env";
import type { HealthResponse } from "../types/health.types";
import type { AppInfo } from "../types/info.types";

function isHealthResponse(
  value: unknown
): value is HealthResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  if (
    !("success" in value) ||
    value.success !== true ||
    !("message" in value) ||
    typeof value.message !== "string" ||
    !("data" in value)
  ) {
    return false;
  }

  const data = value.data;

  if (typeof data !== "object" || data === null) {
    return false;
  }

  return (
    "status" in data &&
    data.status === "healthy" &&
    "uptime" in data &&
    typeof data.uptime === "number" &&
    Number.isFinite(data.uptime) &&
    data.uptime >= 0 &&
    "timestamp" in data &&
    typeof data.timestamp === "string"
  );
}

export async function getHealth(
  signal?: AbortSignal
): Promise<HealthResponse> {
  const response = await fetch(
    `${env.API_BASE_URL}/health`,
    {
      method: "GET",
      signal,
    }
  );

  if (!response.ok) {
    throw new Error(
      `API request failed with status ${response.status}`
    );
  }

  const result: unknown = await response.json();

  if (!isHealthResponse(result)) {
    throw new Error("Invalid health API response");
  }

  return result;
}

//App Info
function isAppInfo(value: unknown): value is AppInfo {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  if (
    !("success" in value) ||
    value.success !== true ||
    !("data" in value)
  ) {
    return false;
  }

  const data = value.data;

  if (typeof data !== "object" || data === null) {
    return false;
  }

  return (
    "name" in data &&
    typeof data.name === "string" &&
    "version" in data &&
    typeof data.version === "string" &&
    "description" in data &&
    typeof data.description === "string"
  );
}

export async function getAppInfo(
  signal?: AbortSignal
): Promise<AppInfo> {
  const response = await fetch(`${env.API_BASE_URL}/info`, {
    method: "GET",
    signal,
  });

  if (!response.ok) {
    throw new Error(
      `API request failed with status ${response.status}`
    );
  }

  const result: unknown = await response.json();

  if (!isAppInfo(result)) {
    throw new Error("Invalid app info API response");
  }

  return result;
}
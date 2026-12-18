const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

if(typeof apiBaseUrl !== "string" || !apiBaseUrl.trim())
{
    throw new Error("VITE_API_BASE_URL is not configured");
}

export const env = Object.freeze({
    API_BASE_URL: apiBaseUrl.trim().replace(/\/+$/, ""),
});

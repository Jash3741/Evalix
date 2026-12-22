import type {
    ApiResponse,
    ErrorApiResponse
} from "../types/api.types.ts";

//API SUCCESS RESPONSE CREATION
export function createSuccessResponse<T>(message:string,
    data:T
):ApiResponse<T>{
    return {
        success:true,
        message,
        data
    }
};

//API ERROR RESPONSE CREATION
export function createErrorResponse(message:string):ErrorApiResponse{
    return {
        success:false,
        message
    }
};
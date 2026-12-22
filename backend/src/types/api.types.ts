//API RESPONSE
export interface ApiResponse<T>{
    success:true,
    message:string,
    data:T,
}

//API ERROR RESPONSE
export interface ErrorApiResponse{
    success:false,
    message:string,
}

export type ApiResult<T> = ApiResponse<T> | ErrorApiResponse;


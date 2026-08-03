import { useQuery } from "@tanstack/react-query"
import type { ApiErrorResponse, ApiResponse, UserResponse } from "../../infrastructure/interfaces";
import { userAction } from "../../core/actions";

export const useUser = () => {
    const {data, isLoading, error} = useQuery<ApiResponse<UserResponse>, ApiErrorResponse>({
        queryKey: ["user/list"],
        queryFn: () => userAction(),
    });

    return {
        data,
        isLoading,
        error
    }
}
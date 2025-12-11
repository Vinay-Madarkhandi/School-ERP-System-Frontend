'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { LoginRequest, LoginResponse, User } from '@/types';
import { wsClient } from '@/lib/websocket/websocket-client';

export function useAuth() {
    const queryClient = useQueryClient();

    const loginMutation = useMutation({
        mutationFn: async (credentials: LoginRequest) => {
            const response = await httpClient.post<LoginResponse>(
                API_ENDPOINTS.AUTH.LOGIN,
                credentials
            );
            return response;
        },
        onSuccess: (data) => {
            httpClient.setAccessToken(data.accessToken);
            wsClient.connect(data.accessToken);
            queryClient.setQueryData(['user'], data.user);
        },
    });

    const logoutMutation = useMutation({
        mutationFn: async () => {
            await httpClient.post(API_ENDPOINTS.AUTH.LOGOUT);
        },
        onSuccess: () => {
            httpClient.clearAccessToken();
            wsClient.disconnect();
            queryClient.clear();
        },
    });

    const userQuery = useQuery<User>({
        queryKey: ['user'],
        queryFn: async () => {
            const user = await httpClient.get<User>(API_ENDPOINTS.USERS.PROFILE);
            return user;
        },
        enabled: !!httpClient.getAccessToken(),
    });

    return {
        login: loginMutation.mutate,
        logout: logoutMutation.mutate,
        user: userQuery.data,
        isLoading: loginMutation.isPending || logoutMutation.isPending || userQuery.isLoading,
        isAuthenticated: !!userQuery.data,
        error: loginMutation.error || logoutMutation.error || userQuery.error,
    };
}

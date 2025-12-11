'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { useAuthStore } from '@/lib/auth/auth-store';
import { wsClient } from '@/lib/websocket/websocket-client';

interface LoginRequest {
    username: string;
    password: string;
}

interface LoginResponse {
    accessToken: string;
    tokenType: string;
    user: {
        id: string;
        username: string;
        email: string;
        firstName: string;
        lastName: string;
        role: string;
        schoolId: string | null;
    };
}

export function useAuthMutations() {
    const queryClient = useQueryClient();
    const { setAuth, clearAuth, updateAccessToken } = useAuthStore();

    const loginMutation = useMutation({
        mutationFn: async (credentials: LoginRequest) => {
            const response = await httpClient.post<LoginResponse>(
                API_ENDPOINTS.AUTH.LOGIN,
                credentials
            );
            return response;
        },
        onSuccess: (data) => {
            setAuth(data.user, data.accessToken);
            httpClient.setAccessToken(data.accessToken);
            wsClient.connect(data.accessToken);
        },
    });

    const logoutMutation = useMutation({
        mutationFn: async () => {
            await httpClient.post(API_ENDPOINTS.AUTH.LOGOUT);
        },
        onSuccess: () => {
            clearAuth();
            httpClient.clearAccessToken();
            wsClient.disconnect();
            queryClient.clear();
        },
    });

    const refreshTokenMutation = useMutation({
        mutationFn: async () => {
            const response = await httpClient.post<LoginResponse>(
                API_ENDPOINTS.AUTH.REFRESH
            );
            return response;
        },
        onSuccess: (data) => {
            updateAccessToken(data.accessToken);
            httpClient.setAccessToken(data.accessToken);
        },
        onError: () => {
            clearAuth();
            httpClient.clearAccessToken();
        },
    });

    return {
        login: loginMutation.mutate,
        logout: logoutMutation.mutate,
        refreshToken: refreshTokenMutation.mutate,
        isLoggingIn: loginMutation.isPending,
        isLoggingOut: logoutMutation.isPending,
        loginError: loginMutation.error,
    };
}

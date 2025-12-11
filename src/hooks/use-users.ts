'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { User, UserCreateRequest, UserUpdateRequest, BulkUserImportRequest, BulkUserImportResponse, ChangePasswordRequest } from '@/types/user';
import { PaginatedResponse } from '@/types/school';

export function useUsers(page = 0, size = 20) {
    return useQuery({
        queryKey: ['users', page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<User>>(
                `${API_ENDPOINTS.USERS.BASE}?page=${page}&size=${size}`
            );
            return response;
        },
    });
}

export function useUsersBySchool(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['users', 'school', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<User>>(
                `${API_ENDPOINTS.USERS.BY_SCHOOL(schoolId)}?page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useUsersByRole(role: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['users', 'role', role, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<User>>(
                `${API_ENDPOINTS.USERS.BY_ROLE(role)}?page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!role,
    });
}

export function useSearchUsers(query: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['users', 'search', query, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<User>>(
                `${API_ENDPOINTS.USERS.SEARCH}?query=${query}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: query.length > 0,
    });
}

export function useUser(id: string) {
    return useQuery({
        queryKey: ['user', id],
        queryFn: async () => {
            const response = await httpClient.get<User>(API_ENDPOINTS.USERS.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useCurrentUser() {
    return useQuery({
        queryKey: ['user', 'me'],
        queryFn: async () => {
            const response = await httpClient.get<User>(API_ENDPOINTS.USERS.ME);
            return response;
        },
    });
}

export function useUserMutations() {
    const queryClient = useQueryClient();

    const createUser = useMutation({
        mutationFn: async (data: UserCreateRequest) => {
            const response = await httpClient.post<User>(API_ENDPOINTS.USERS.CREATE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
    });

    const updateUser = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: UserUpdateRequest }) => {
            const response = await httpClient.put<User>(API_ENDPOINTS.USERS.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
            queryClient.invalidateQueries({ queryKey: ['user'] });
        },
    });

    const assignRole = useMutation({
        mutationFn: async ({ id, role }: { id: string; role: string }) => {
            const response = await httpClient.put<User>(
                `${API_ENDPOINTS.USERS.ASSIGN_ROLE(id)}?role=${role}`
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
            queryClient.invalidateQueries({ queryKey: ['user'] });
        },
    });

    const activateUser = useMutation({
        mutationFn: async (id: string) => {
            const response = await httpClient.put<User>(API_ENDPOINTS.USERS.ACTIVATE(id));
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
            queryClient.invalidateQueries({ queryKey: ['user'] });
        },
    });

    const deactivateUser = useMutation({
        mutationFn: async (id: string) => {
            const response = await httpClient.put<User>(API_ENDPOINTS.USERS.DEACTIVATE(id));
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
            queryClient.invalidateQueries({ queryKey: ['user'] });
        },
    });

    const deleteUser = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.USERS.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
    });

    const changePassword = useMutation({
        mutationFn: async (data: ChangePasswordRequest) => {
            await httpClient.put(API_ENDPOINTS.USERS.CHANGE_PASSWORD, data);
        },
    });

    const bulkImport = useMutation({
        mutationFn: async (data: BulkUserImportRequest) => {
            const response = await httpClient.post<BulkUserImportResponse>(
                API_ENDPOINTS.USERS.BULK_IMPORT,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
    });

    return {
        createUser: createUser.mutate,
        updateUser: updateUser.mutate,
        assignRole: assignRole.mutate,
        activateUser: activateUser.mutate,
        deactivateUser: deactivateUser.mutate,
        deleteUser: deleteUser.mutate,
        changePassword: changePassword.mutate,
        bulkImport: bulkImport.mutate,
        isCreating: createUser.isPending,
        isUpdating: updateUser.isPending,
        createError: createUser.error,
        updateError: updateUser.error,
    };
}

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import {
    School,
    SchoolCreateRequest,
    SchoolUpdateRequest,
    PaginatedResponse,
    SchoolStatus,
} from '@/types/school';

export function useSchools(page = 0, size = 20) {
    return useQuery({
        queryKey: ['schools', page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<School>>(
                `${API_ENDPOINTS.PLATFORM.SCHOOLS}?page=${page}&size=${size}`
            );
            return response;
        },
    });
}

export function useSchoolsByStatus(status: SchoolStatus, page = 0, size = 20) {
    return useQuery({
        queryKey: ['schools', 'status', status, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<School>>(
                `${API_ENDPOINTS.PLATFORM.SCHOOLS_BY_STATUS(status)}?page=${page}&size=${size}`
            );
            return response;
        },
    });
}

export function useSearchSchools(query: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['schools', 'search', query, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<School>>(
                `${API_ENDPOINTS.PLATFORM.SCHOOLS_SEARCH}?query=${query}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: query.length > 0,
    });
}

export function useSchool(id: string) {
    return useQuery({
        queryKey: ['school', id],
        queryFn: async () => {
            const response = await httpClient.get<School>(API_ENDPOINTS.SCHOOLS.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useSchoolMutations() {
    const queryClient = useQueryClient();

    const createSchool = useMutation({
        mutationFn: async (data: SchoolCreateRequest) => {
            const response = await httpClient.post<School>(API_ENDPOINTS.SCHOOLS.CREATE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['schools'] });
        },
    });

    const updateSchool = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: SchoolUpdateRequest }) => {
            const response = await httpClient.put<School>(API_ENDPOINTS.SCHOOLS.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['schools'] });
            queryClient.invalidateQueries({ queryKey: ['school'] });
        },
    });

    const verifySchool = useMutation({
        mutationFn: async (id: string) => {
            const response = await httpClient.put<School>(API_ENDPOINTS.PLATFORM.SCHOOL_VERIFY(id));
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['schools'] });
            queryClient.invalidateQueries({ queryKey: ['school'] });
        },
    });

    const activateSchool = useMutation({
        mutationFn: async (id: string) => {
            const response = await httpClient.put<School>(API_ENDPOINTS.PLATFORM.SCHOOL_ACTIVATE(id));
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['schools'] });
            queryClient.invalidateQueries({ queryKey: ['school'] });
        },
    });

    const suspendSchool = useMutation({
        mutationFn: async (id: string) => {
            const response = await httpClient.put<School>(API_ENDPOINTS.PLATFORM.SCHOOL_SUSPEND(id));
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['schools'] });
            queryClient.invalidateQueries({ queryKey: ['school'] });
        },
    });

    const deleteSchool = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.PLATFORM.SCHOOL_DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['schools'] });
        },
    });

    return {
        createSchool: createSchool.mutate,
        updateSchool: updateSchool.mutate,
        verifySchool: verifySchool.mutate,
        activateSchool: activateSchool.mutate,
        suspendSchool: suspendSchool.mutate,
        deleteSchool: deleteSchool.mutate,
        isCreating: createSchool.isPending,
        isUpdating: updateSchool.isPending,
        createError: createSchool.error,
        updateError: updateSchool.error,
    };
}

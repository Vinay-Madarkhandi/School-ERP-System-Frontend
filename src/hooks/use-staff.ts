'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { Staff, StaffCreateRequest, StaffUpdateRequest, StaffStatus, Department, Designation } from '@/types/staff';
import { PaginatedResponse } from '@/types/school';

export function useStaff(page = 0, size = 20) {
    return useQuery({
        queryKey: ['staff', page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Staff>>(
                `${API_ENDPOINTS.STAFF.BASE}?page=${page}&size=${size}`
            );
            return response;
        },
    });
}

export function useStaffBySchool(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['staff', 'school', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Staff>>(
                `${API_ENDPOINTS.STAFF.BY_SCHOOL(schoolId)}?page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useStaffByDepartment(schoolId: string, department: Department, page = 0, size = 20) {
    return useQuery({
        queryKey: ['staff', 'department', schoolId, department, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Staff>>(
                `${API_ENDPOINTS.STAFF.BY_DEPARTMENT(department)}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId && !!department,
    });
}

export function useStaffByDesignation(schoolId: string, designation: Designation, page = 0, size = 20) {
    return useQuery({
        queryKey: ['staff', 'designation', schoolId, designation, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Staff>>(
                `${API_ENDPOINTS.STAFF.BY_DESIGNATION(designation)}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId && !!designation,
    });
}

export function useStaffByStatus(schoolId: string, status: StaffStatus, page = 0, size = 20) {
    return useQuery({
        queryKey: ['staff', 'status', schoolId, status, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Staff>>(
                `${API_ENDPOINTS.STAFF.BY_STATUS(status)}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId && !!status,
    });
}

export function useSearchStaff(schoolId: string, query: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['staff', 'search', schoolId, query, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Staff>>(
                `${API_ENDPOINTS.STAFF.SEARCH}?schoolId=${schoolId}&query=${query}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId && query.length > 0,
    });
}

export function useStaffMember(id: string) {
    return useQuery({
        queryKey: ['staff', id],
        queryFn: async () => {
            const response = await httpClient.get<Staff>(API_ENDPOINTS.STAFF.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useClassTeachers(schoolId: string) {
    return useQuery({
        queryKey: ['staff', 'class-teachers', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Staff[]>(
                `${API_ENDPOINTS.STAFF.CLASS_TEACHERS}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useHODs(schoolId: string) {
    return useQuery({
        queryKey: ['staff', 'hods', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Staff[]>(
                `${API_ENDPOINTS.STAFF.HODS}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useStaffMutations() {
    const queryClient = useQueryClient();

    const createStaff = useMutation({
        mutationFn: async (data: StaffCreateRequest) => {
            const response = await httpClient.post<Staff>(API_ENDPOINTS.STAFF.CREATE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['staff'] });
        },
    });

    const updateStaff = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: StaffUpdateRequest }) => {
            const response = await httpClient.put<Staff>(API_ENDPOINTS.STAFF.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['staff'] });
        },
    });

    const updateStatus = useMutation({
        mutationFn: async ({ id, status }: { id: string; status: StaffStatus }) => {
            const response = await httpClient.put<Staff>(
                `${API_ENDPOINTS.STAFF.UPDATE_STATUS(id)}?status=${status}`
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['staff'] });
        },
    });

    const deleteStaff = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.STAFF.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['staff'] });
        },
    });

    return {
        createStaff: createStaff.mutate,
        updateStaff: updateStaff.mutate,
        updateStatus: updateStatus.mutate,
        deleteStaff: deleteStaff.mutate,
        isCreating: createStaff.isPending,
        isUpdating: updateStaff.isPending,
        createError: createStaff.error,
        updateError: updateStaff.error,
    };
}

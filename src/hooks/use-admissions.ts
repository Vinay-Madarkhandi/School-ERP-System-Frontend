'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { Admission, AdmissionCreateRequest, AdmissionUpdateRequest, AdmissionStatus, ApprovalRequest, RejectionRequest } from '@/types/admission';
import { PaginatedResponse } from '@/types/school';

export function useAdmissions(page = 0, size = 20) {
    return useQuery({
        queryKey: ['admissions', page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Admission>>(
                `${API_ENDPOINTS.ADMISSIONS.BASE}?page=${page}&size=${size}`
            );
            return response;
        },
    });
}

export function useAdmissionsBySchool(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['admissions', 'school', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Admission>>(
                `${API_ENDPOINTS.ADMISSIONS.BY_SCHOOL(schoolId)}?page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useAdmissionsByStatus(schoolId: string, status: AdmissionStatus, page = 0, size = 20) {
    return useQuery({
        queryKey: ['admissions', 'status', schoolId, status, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Admission>>(
                `${API_ENDPOINTS.ADMISSIONS.BY_STATUS(status)}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId && !!status,
    });
}

export function useSearchAdmissions(schoolId: string, query: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['admissions', 'search', schoolId, query, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Admission>>(
                `${API_ENDPOINTS.ADMISSIONS.SEARCH}?schoolId=${schoolId}&query=${query}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId && query.length > 0,
    });
}

export function useAdmission(id: string) {
    return useQuery({
        queryKey: ['admission', id],
        queryFn: async () => {
            const response = await httpClient.get<Admission>(API_ENDPOINTS.ADMISSIONS.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useAdmissionMutations() {
    const queryClient = useQueryClient();

    const createAdmission = useMutation({
        mutationFn: async (data: AdmissionCreateRequest) => {
            const response = await httpClient.post<Admission>(API_ENDPOINTS.ADMISSIONS.CREATE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admissions'] });
        },
    });

    const updateAdmission = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: AdmissionUpdateRequest }) => {
            const response = await httpClient.put<Admission>(API_ENDPOINTS.ADMISSIONS.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admissions'] });
            queryClient.invalidateQueries({ queryKey: ['admission'] });
        },
    });

    const submitAdmission = useMutation({
        mutationFn: async (id: string) => {
            const response = await httpClient.post<Admission>(API_ENDPOINTS.ADMISSIONS.SUBMIT(id));
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admissions'] });
            queryClient.invalidateQueries({ queryKey: ['admission'] });
        },
    });

    const approveAdmission = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: ApprovalRequest }) => {
            const response = await httpClient.post<Admission>(API_ENDPOINTS.ADMISSIONS.APPROVE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admissions'] });
            queryClient.invalidateQueries({ queryKey: ['admission'] });
        },
    });

    const rejectAdmission = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: RejectionRequest }) => {
            const response = await httpClient.post<Admission>(API_ENDPOINTS.ADMISSIONS.REJECT(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admissions'] });
            queryClient.invalidateQueries({ queryKey: ['admission'] });
        },
    });

    const uploadDocument = useMutation({
        mutationFn: async ({ id, documentType, file }: { id: string; documentType: string; file: File }) => {
            const formData = new FormData();
            formData.append('file', file);
            const response = await httpClient.post<Admission>(
                API_ENDPOINTS.ADMISSIONS.UPLOAD_DOCUMENT(id, documentType),
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admissions'] });
            queryClient.invalidateQueries({ queryKey: ['admission'] });
        },
    });

    const deleteAdmission = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.ADMISSIONS.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admissions'] });
        },
    });

    return {
        createAdmission: createAdmission.mutate,
        updateAdmission: updateAdmission.mutate,
        submitAdmission: submitAdmission.mutate,
        approveAdmission: approveAdmission.mutate,
        rejectAdmission: rejectAdmission.mutate,
        uploadDocument: uploadDocument.mutate,
        deleteAdmission: deleteAdmission.mutate,
        isCreating: createAdmission.isPending,
        isUpdating: updateAdmission.isPending,
        isSubmitting: submitAdmission.isPending,
        isApproving: approveAdmission.isPending,
        isRejecting: rejectAdmission.isPending,
        isUploading: uploadDocument.isPending,
        createError: createAdmission.error,
        updateError: updateAdmission.error,
    };
}

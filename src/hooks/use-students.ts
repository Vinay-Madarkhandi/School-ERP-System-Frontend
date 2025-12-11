'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { Student, StudentCreateRequest, StudentUpdateRequest, StudentStatus } from '@/types/student';
import { PaginatedResponse } from '@/types/school';

export function useStudents(page = 0, size = 20) {
    return useQuery({
        queryKey: ['students', page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Student>>(
                `${API_ENDPOINTS.STUDENTS.BASE}?page=${page}&size=${size}`
            );
            return response;
        },
    });
}

export function useStudentsBySchool(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['students', 'school', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Student>>(
                `${API_ENDPOINTS.STUDENTS.BY_SCHOOL(schoolId)}?page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useStudentsByClass(classId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['students', 'class', classId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Student>>(
                `${API_ENDPOINTS.STUDENTS.BY_CLASS(classId)}?page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!classId,
    });
}

export function useStudentsByParent(parentId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['students', 'parent', parentId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Student>>(
                `${API_ENDPOINTS.STUDENTS.BY_PARENT(parentId)}?page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!parentId,
    });
}

export function useSearchStudents(schoolId: string, query: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['students', 'search', schoolId, query, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Student>>(
                `${API_ENDPOINTS.STUDENTS.SEARCH}?schoolId=${schoolId}&query=${query}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId && query.length > 0,
    });
}

export function useStudent(id: string) {
    return useQuery({
        queryKey: ['student', id],
        queryFn: async () => {
            const response = await httpClient.get<Student>(API_ENDPOINTS.STUDENTS.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useStudentMutations() {
    const queryClient = useQueryClient();

    const createStudent = useMutation({
        mutationFn: async (data: StudentCreateRequest) => {
            const response = await httpClient.post<Student>(API_ENDPOINTS.STUDENTS.CREATE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['students'] });
        },
    });

    const updateStudent = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: StudentUpdateRequest }) => {
            const response = await httpClient.put<Student>(API_ENDPOINTS.STUDENTS.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['students'] });
            queryClient.invalidateQueries({ queryKey: ['student'] });
        },
    });

    const uploadPhoto = useMutation({
        mutationFn: async ({ id, file }: { id: string; file: File }) => {
            const formData = new FormData();
            formData.append('file', file);
            const response = await httpClient.post<Student>(
                API_ENDPOINTS.STUDENTS.UPLOAD_PHOTO(id),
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
            queryClient.invalidateQueries({ queryKey: ['students'] });
            queryClient.invalidateQueries({ queryKey: ['student'] });
        },
    });

    const updateStatus = useMutation({
        mutationFn: async ({ id, status }: { id: string; status: StudentStatus }) => {
            const response = await httpClient.put<Student>(
                `${API_ENDPOINTS.STUDENTS.UPDATE_STATUS(id)}?status=${status}`
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['students'] });
            queryClient.invalidateQueries({ queryKey: ['student'] });
        },
    });

    const deleteStudent = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.STUDENTS.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['students'] });
        },
    });

    return {
        createStudent: createStudent.mutate,
        updateStudent: updateStudent.mutate,
        uploadPhoto: uploadPhoto.mutate,
        updateStatus: updateStatus.mutate,
        deleteStudent: deleteStudent.mutate,
        isCreating: createStudent.isPending,
        isUpdating: updateStudent.isPending,
        isUploading: uploadPhoto.isPending,
        createError: createStudent.error,
        updateError: updateStudent.error,
    };
}

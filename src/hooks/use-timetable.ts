'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { ClassTimetable, ExamTimetable, ClassTimetableRequest, ExamTimetableRequest, PeriodRequest, ConflictResponse, Period } from '@/types/timetable';
import { PaginatedResponse } from '@/types/school';

export function useClassTimetables(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['classTimetables', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<ClassTimetable>>(
                `${API_ENDPOINTS.TIMETABLE.CLASS_TIMETABLES}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useClassTimetable(id: string) {
    return useQuery({
        queryKey: ['classTimetable', id],
        queryFn: async () => {
            const response = await httpClient.get<ClassTimetable>(
                API_ENDPOINTS.TIMETABLE.CLASS_TIMETABLE_BY_ID(id)
            );
            return response;
        },
        enabled: !!id,
    });
}

export function useClassTimetablesByClass(schoolId: string, classId: string) {
    return useQuery({
        queryKey: ['classTimetables', 'byClass', schoolId, classId],
        queryFn: async () => {
            const response = await httpClient.get<ClassTimetable[]>(
                `${API_ENDPOINTS.TIMETABLE.CLASS_TIMETABLES_BY_CLASS}?schoolId=${schoolId}&classId=${classId}`
            );
            return response;
        },
        enabled: !!schoolId && !!classId,
    });
}

export function useActiveClassTimetable(classId: string) {
    return useQuery({
        queryKey: ['classTimetable', 'active', classId],
        queryFn: async () => {
            const response = await httpClient.get<ClassTimetable>(
                `${API_ENDPOINTS.TIMETABLE.ACTIVE_CLASS_TIMETABLE}?classId=${classId}`
            );
            return response;
        },
        enabled: !!classId,
    });
}

export function useExamTimetables(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['examTimetables', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<ExamTimetable>>(
                `${API_ENDPOINTS.TIMETABLE.EXAM_TIMETABLES}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useExamTimetable(id: string) {
    return useQuery({
        queryKey: ['examTimetable', id],
        queryFn: async () => {
            const response = await httpClient.get<ExamTimetable>(
                API_ENDPOINTS.TIMETABLE.EXAM_TIMETABLE_BY_ID(id)
            );
            return response;
        },
        enabled: !!id,
    });
}

export function useExamTimetablesByClass(schoolId: string, classId: string) {
    return useQuery({
        queryKey: ['examTimetables', 'byClass', schoolId, classId],
        queryFn: async () => {
            const response = await httpClient.get<ExamTimetable[]>(
                `${API_ENDPOINTS.TIMETABLE.EXAM_TIMETABLES_BY_CLASS}?schoolId=${schoolId}&classId=${classId}`
            );
            return response;
        },
        enabled: !!schoolId && !!classId,
    });
}

export function useTeacherTimetable(teacherId: string) {
    return useQuery({
        queryKey: ['teacherTimetable', teacherId],
        queryFn: async () => {
            const response = await httpClient.get<Period[]>(
                API_ENDPOINTS.TIMETABLE.TEACHER_TIMETABLE(teacherId)
            );
            return response;
        },
        enabled: !!teacherId,
    });
}

export function useTimetableMutations() {
    const queryClient = useQueryClient();

    const createClassTimetable = useMutation({
        mutationFn: async (data: ClassTimetableRequest) => {
            const response = await httpClient.post<ClassTimetable>(API_ENDPOINTS.TIMETABLE.CLASS_TIMETABLES, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['classTimetables'] });
        },
    });

    const updateClassTimetable = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: ClassTimetableRequest }) => {
            const response = await httpClient.put<ClassTimetable>(
                API_ENDPOINTS.TIMETABLE.CLASS_TIMETABLE_BY_ID(id),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['classTimetables'] });
        },
    });

    const activateClassTimetable = useMutation({
        mutationFn: async (id: string) => {
            const response = await httpClient.post<ClassTimetable>(
                API_ENDPOINTS.TIMETABLE.CLASS_TIMETABLE_ACTIVATE(id),
                {}
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['classTimetables'] });
        },
    });

    const createExamTimetable = useMutation({
        mutationFn: async (data: ExamTimetableRequest) => {
            const response = await httpClient.post<ExamTimetable>(API_ENDPOINTS.TIMETABLE.EXAM_TIMETABLES, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['examTimetables'] });
        },
    });

    const updateExamTimetable = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: ExamTimetableRequest }) => {
            const response = await httpClient.put<ExamTimetable>(
                API_ENDPOINTS.TIMETABLE.EXAM_TIMETABLE_BY_ID(id),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['examTimetables'] });
        },
    });

    const activateExamTimetable = useMutation({
        mutationFn: async (id: string) => {
            const response = await httpClient.post<ExamTimetable>(
                API_ENDPOINTS.TIMETABLE.EXAM_TIMETABLE_ACTIVATE(id),
                {}
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['examTimetables'] });
        },
    });

    const checkConflicts = useMutation({
        mutationFn: async (data: PeriodRequest) => {
            const response = await httpClient.post<ConflictResponse>(
                API_ENDPOINTS.TIMETABLE.CHECK_CONFLICTS,
                data
            );
            return response;
        },
    });

    return {
        createClassTimetable: createClassTimetable.mutate,
        updateClassTimetable: updateClassTimetable.mutate,
        activateClassTimetable: activateClassTimetable.mutate,
        createExamTimetable: createExamTimetable.mutate,
        updateExamTimetable: updateExamTimetable.mutate,
        activateExamTimetable: activateExamTimetable.mutate,
        checkConflicts: checkConflicts.mutate,
        isCreatingClassTimetable: createClassTimetable.isPending,
        isCreatingExamTimetable: createExamTimetable.isPending,
        isActivating: activateClassTimetable.isPending || activateExamTimetable.isPending,
    };
}

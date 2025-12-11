'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { Exam, ExamRequest, ExamMarks, MarksEntryRequest, BulkMarksEntryRequest, Result, ExamStatistics } from '@/types/exam';
import { PaginatedResponse } from '@/types/school';

export function useExams(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['exams', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Exam>>(
                `${API_ENDPOINTS.EXAMS.BASE}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useExam(id: string) {
    return useQuery({
        queryKey: ['exam', id],
        queryFn: async () => {
            const response = await httpClient.get<Exam>(API_ENDPOINTS.EXAMS.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useExamsByClass(schoolId: string, classId: string) {
    return useQuery({
        queryKey: ['exams', 'byClass', schoolId, classId],
        queryFn: async () => {
            const response = await httpClient.get<Exam[]>(
                `${API_ENDPOINTS.EXAMS.BY_CLASS(classId)}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId && !!classId,
    });
}

export function useExamMarks(examId: string) {
    return useQuery({
        queryKey: ['examMarks', examId],
        queryFn: async () => {
            const response = await httpClient.get<ExamMarks[]>(API_ENDPOINTS.EXAMS.MARKS(examId));
            return response;
        },
        enabled: !!examId,
    });
}

export function useStudentMarks(studentId: string) {
    return useQuery({
        queryKey: ['studentMarks', studentId],
        queryFn: async () => {
            const response = await httpClient.get<ExamMarks[]>(
                API_ENDPOINTS.EXAMS.MARKS_BY_STUDENT(studentId)
            );
            return response;
        },
        enabled: !!studentId,
    });
}

export function useExamStatistics(examId: string) {
    return useQuery({
        queryKey: ['examStatistics', examId],
        queryFn: async () => {
            const response = await httpClient.get<ExamStatistics>(
                API_ENDPOINTS.EXAMS.STATISTICS(examId)
            );
            return response;
        },
        enabled: !!examId,
    });
}

export function useExamResults(examId: string) {
    return useQuery({
        queryKey: ['examResults', examId],
        queryFn: async () => {
            const response = await httpClient.get<Result[]>(API_ENDPOINTS.EXAMS.RESULTS(examId));
            return response;
        },
        enabled: !!examId,
    });
}

export function useResult(resultId: string) {
    return useQuery({
        queryKey: ['result', resultId],
        queryFn: async () => {
            const response = await httpClient.get<Result>(API_ENDPOINTS.EXAMS.RESULT_BY_ID(resultId));
            return response;
        },
        enabled: !!resultId,
    });
}

export function useStudentResults(studentId: string) {
    return useQuery({
        queryKey: ['studentResults', studentId],
        queryFn: async () => {
            const response = await httpClient.get<Result[]>(
                API_ENDPOINTS.EXAMS.RESULTS_BY_STUDENT(studentId)
            );
            return response;
        },
        enabled: !!studentId,
    });
}

export function useExamMutations() {
    const queryClient = useQueryClient();

    const createExam = useMutation({
        mutationFn: async (data: ExamRequest) => {
            const response = await httpClient.post<Exam>(API_ENDPOINTS.EXAMS.BASE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['exams'] });
        },
    });

    const updateExam = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: ExamRequest }) => {
            const response = await httpClient.put<Exam>(API_ENDPOINTS.EXAMS.BY_ID(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['exams'] });
        },
    });

    const enterMarks = useMutation({
        mutationFn: async ({ examId, data }: { examId: string; data: MarksEntryRequest }) => {
            const response = await httpClient.post<ExamMarks>(
                API_ENDPOINTS.EXAMS.MARKS(examId),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['examMarks'] });
            queryClient.invalidateQueries({ queryKey: ['studentMarks'] });
        },
    });

    const enterBulkMarks = useMutation({
        mutationFn: async ({ examId, data }: { examId: string; data: BulkMarksEntryRequest }) => {
            const response = await httpClient.post<ExamMarks[]>(
                API_ENDPOINTS.EXAMS.MARKS_BULK(examId),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['examMarks'] });
            queryClient.invalidateQueries({ queryKey: ['studentMarks'] });
        },
    });

    const publishResults = useMutation({
        mutationFn: async (examId: string) => {
            const response = await httpClient.post<Exam>(API_ENDPOINTS.EXAMS.PUBLISH(examId), {});
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['exams'] });
            queryClient.invalidateQueries({ queryKey: ['examResults'] });
            queryClient.invalidateQueries({ queryKey: ['studentResults'] });
        },
    });

    return {
        createExam: createExam.mutate,
        updateExam: updateExam.mutate,
        enterMarks: enterMarks.mutate,
        enterBulkMarks: enterBulkMarks.mutate,
        publishResults: publishResults.mutate,
        isCreating: createExam.isPending,
        isUpdating: updateExam.isPending,
        isEnteringMarks: enterMarks.isPending || enterBulkMarks.isPending,
        isPublishing: publishResults.isPending,
    };
}

export function downloadReportCard(resultId: string) {
    const url = API_ENDPOINTS.EXAMS.REPORT_CARD(resultId);
    window.open(url, '_blank');
}

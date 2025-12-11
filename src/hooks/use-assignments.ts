'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import {
    Assignment,
    AssignmentRequest,
    AssignmentSubmission,
    SubmissionRequest,
    GradingRequest,
} from '@/types/assignment';
import { PaginatedResponse } from '@/types/school';

export function useAssignments(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['assignments', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Assignment>>(
                `${API_ENDPOINTS.ASSIGNMENTS.BASE}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useAssignment(id: string) {
    return useQuery({
        queryKey: ['assignment', id],
        queryFn: async () => {
            const response = await httpClient.get<Assignment>(API_ENDPOINTS.ASSIGNMENTS.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useAssignmentsByTeacher(schoolId: string, teacherId: string) {
    return useQuery({
        queryKey: ['assignments', 'teacher', schoolId, teacherId],
        queryFn: async () => {
            const response = await httpClient.get<Assignment[]>(
                `${API_ENDPOINTS.ASSIGNMENTS.BY_TEACHER(teacherId)}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId && !!teacherId,
    });
}

export function useAssignmentsByClass(schoolId: string, classId: string) {
    return useQuery({
        queryKey: ['assignments', 'class', schoolId, classId],
        queryFn: async () => {
            const response = await httpClient.get<Assignment[]>(
                `${API_ENDPOINTS.ASSIGNMENTS.BY_CLASS(classId)}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId && !!classId,
    });
}

export function useUpcomingAssignments(schoolId: string, classId: string) {
    return useQuery({
        queryKey: ['assignments', 'upcoming', schoolId, classId],
        queryFn: async () => {
            const response = await httpClient.get<Assignment[]>(
                `${API_ENDPOINTS.ASSIGNMENTS.UPCOMING(classId)}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId && !!classId,
    });
}

export function useAssignmentSubmissions(assignmentId: string) {
    return useQuery({
        queryKey: ['submissions', assignmentId],
        queryFn: async () => {
            const response = await httpClient.get<AssignmentSubmission[]>(
                API_ENDPOINTS.ASSIGNMENTS.SUBMISSIONS(assignmentId)
            );
            return response;
        },
        enabled: !!assignmentId,
    });
}

export function useStudentSubmissions(studentId: string) {
    return useQuery({
        queryKey: ['submissions', 'student', studentId],
        queryFn: async () => {
            const response = await httpClient.get<AssignmentSubmission[]>(
                API_ENDPOINTS.ASSIGNMENTS.STUDENT_SUBMISSIONS(studentId)
            );
            return response;
        },
        enabled: !!studentId,
    });
}

export function useSubmission(assignmentId: string, studentId: string) {
    return useQuery({
        queryKey: ['submission', assignmentId, studentId],
        queryFn: async () => {
            const response = await httpClient.get<AssignmentSubmission>(
                API_ENDPOINTS.ASSIGNMENTS.SUBMISSION(assignmentId, studentId)
            );
            return response;
        },
        enabled: !!assignmentId && !!studentId,
    });
}

export function useAssignmentMutations() {
    const queryClient = useQueryClient();

    const createAssignment = useMutation({
        mutationFn: async ({
            data,
            teacherId,
            teacherName,
        }: {
            data: AssignmentRequest;
            teacherId: string;
            teacherName: string;
        }) => {
            const response = await httpClient.post<Assignment>(
                `${API_ENDPOINTS.ASSIGNMENTS.CREATE}?teacherId=${teacherId}&teacherName=${encodeURIComponent(
                    teacherName
                )}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assignments'] });
        },
    });

    const updateAssignment = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: AssignmentRequest }) => {
            const response = await httpClient.put<Assignment>(API_ENDPOINTS.ASSIGNMENTS.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assignments'] });
        },
    });

    const publishAssignment = useMutation({
        mutationFn: async ({ id, publishedBy }: { id: string; publishedBy: string }) => {
            const response = await httpClient.post<Assignment>(
                `${API_ENDPOINTS.ASSIGNMENTS.PUBLISH(id)}?publishedBy=${publishedBy}`,
                {}
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assignments'] });
        },
    });

    const deleteAssignment = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.ASSIGNMENTS.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assignments'] });
        },
    });

    const submitAssignment = useMutation({
        mutationFn: async ({
            id,
            data,
            studentName,
            rollNumber,
        }: {
            id: string;
            data: SubmissionRequest;
            studentName: string;
            rollNumber: string;
        }) => {
            const response = await httpClient.post<AssignmentSubmission>(
                `${API_ENDPOINTS.ASSIGNMENTS.SUBMIT(id)}?studentName=${encodeURIComponent(
                    studentName
                )}&rollNumber=${rollNumber}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['submissions'] });
            queryClient.invalidateQueries({ queryKey: ['assignments'] });
        },
    });

    const gradeSubmission = useMutation({
        mutationFn: async ({ data, gradedBy }: { data: GradingRequest; gradedBy: string }) => {
            const response = await httpClient.post<AssignmentSubmission>(
                `${API_ENDPOINTS.ASSIGNMENTS.GRADE}?gradedBy=${gradedBy}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['submissions'] });
        },
    });

    return {
        createAssignment,
        updateAssignment,
        publishAssignment,
        deleteAssignment,
        submitAssignment,
        gradeSubmission,
        isCreating: createAssignment.isPending,
        isUpdating: updateAssignment.isPending,
        isPublishing: publishAssignment.isPending,
        isDeleting: deleteAssignment.isPending,
        isSubmitting: submitAssignment.isPending,
        isGrading: gradeSubmission.isPending,
    };
}

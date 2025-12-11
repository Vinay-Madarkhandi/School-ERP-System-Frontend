'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { Attendance, AttendanceMarkRequest, BulkAttendanceMarkRequest, RFIDImportRequest, AttendanceReport } from '@/types/attendance';
import { PaginatedResponse } from '@/types/school';

export function useStudentAttendance(studentId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['attendance', 'student', studentId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Attendance>>(
                `${API_ENDPOINTS.ATTENDANCE.GET_STUDENTS}?studentId=${studentId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!studentId,
    });
}

export function useStudentAttendanceHistory(studentId: string, startDate: string, endDate: string) {
    return useQuery({
        queryKey: ['attendance', 'history', studentId, startDate, endDate],
        queryFn: async () => {
            const response = await httpClient.get<Attendance[]>(
                `${API_ENDPOINTS.ATTENDANCE.STUDENT_HISTORY(studentId)}?startDate=${startDate}&endDate=${endDate}`
            );
            return response;
        },
        enabled: !!studentId && !!startDate && !!endDate,
    });
}

export function useStudentAttendanceReport(studentId: string, startDate: string, endDate: string) {
    return useQuery({
        queryKey: ['attendance', 'report', studentId, startDate, endDate],
        queryFn: async () => {
            const response = await httpClient.get<AttendanceReport>(
                `${API_ENDPOINTS.ATTENDANCE.STUDENT_REPORT(studentId)}?startDate=${startDate}&endDate=${endDate}`
            );
            return response;
        },
        enabled: !!studentId && !!startDate && !!endDate,
    });
}

export function useClassAttendance(classId: string, date: string) {
    return useQuery({
        queryKey: ['attendance', 'class', classId, date],
        queryFn: async () => {
            const response = await httpClient.get<Attendance[]>(
                `${API_ENDPOINTS.ATTENDANCE.BY_CLASS(classId)}?date=${date}`
            );
            return response;
        },
        enabled: !!classId && !!date,
    });
}

export function useAttendanceMutations() {
    const queryClient = useQueryClient();

    const markAttendance = useMutation({
        mutationFn: async (data: AttendanceMarkRequest) => {
            const response = await httpClient.post<Attendance>(API_ENDPOINTS.ATTENDANCE.MARK_STUDENT, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['attendance'] });
        },
    });

    const markBulkAttendance = useMutation({
        mutationFn: async (data: BulkAttendanceMarkRequest) => {
            const response = await httpClient.post<Attendance[]>(API_ENDPOINTS.ATTENDANCE.MARK_BULK, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['attendance'] });
        },
    });

    const importRFID = useMutation({
        mutationFn: async (data: RFIDImportRequest) => {
            const response = await httpClient.post<Attendance[]>(API_ENDPOINTS.ATTENDANCE.RFID_IMPORT, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['attendance'] });
        },
    });

    return {
        markAttendance: markAttendance.mutate,
        markBulkAttendance: markBulkAttendance.mutate,
        importRFID: importRFID.mutate,
        isMarking: markAttendance.isPending,
        isBulkMarking: markBulkAttendance.isPending,
        isImporting: importRFID.isPending,
        markError: markAttendance.error,
        bulkError: markBulkAttendance.error,
    };
}

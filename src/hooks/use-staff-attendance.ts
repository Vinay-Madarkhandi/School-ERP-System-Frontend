'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { StaffAttendance, StaffAttendanceMarkRequest, StaffAttendanceReport, Leave, LeaveRequest, LeaveApprovalRequest, LeaveRejectionRequest } from '@/types/staff-attendance';
import { PaginatedResponse } from '@/types/school';

export function useStaffAttendance(staffId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['staffAttendance', staffId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<StaffAttendance>>(
                `${API_ENDPOINTS.STAFF_ATTENDANCE.GET_STAFF}?staffId=${staffId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!staffId,
    });
}

export function useStaffAttendanceHistory(staffId: string, startDate: string, endDate: string) {
    return useQuery({
        queryKey: ['staffAttendance', 'history', staffId, startDate, endDate],
        queryFn: async () => {
            const response = await httpClient.get<StaffAttendance[]>(
                `${API_ENDPOINTS.STAFF_ATTENDANCE.STAFF_HISTORY(staffId)}?startDate=${startDate}&endDate=${endDate}`
            );
            return response;
        },
        enabled: !!staffId && !!startDate && !!endDate,
    });
}

export function useStaffAttendanceReport(staffId: string, startDate: string, endDate: string) {
    return useQuery({
        queryKey: ['staffAttendance', 'report', staffId, startDate, endDate],
        queryFn: async () => {
            const response = await httpClient.get<StaffAttendanceReport>(
                `${API_ENDPOINTS.STAFF_ATTENDANCE.STAFF_REPORT(staffId)}?startDate=${startDate}&endDate=${endDate}`
            );
            return response;
        },
        enabled: !!staffId && !!startDate && !!endDate,
    });
}

export function useStaffAttendanceMutations() {
    const queryClient = useQueryClient();

    const markAttendance = useMutation({
        mutationFn: async (data: StaffAttendanceMarkRequest) => {
            const response = await httpClient.post<StaffAttendance>(API_ENDPOINTS.STAFF_ATTENDANCE.MARK, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['staffAttendance'] });
        },
    });

    return {
        markAttendance: markAttendance.mutate,
        isMarking: markAttendance.isPending,
        markError: markAttendance.error,
    };
}

export function useLeaves(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['leaves', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Leave>>(
                `${API_ENDPOINTS.LEAVES.BASE}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function usePendingLeaves(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['leaves', 'pending', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Leave>>(
                `${API_ENDPOINTS.LEAVES.PENDING}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useStaffLeaves(staffId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['leaves', 'staff', staffId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Leave>>(
                `${API_ENDPOINTS.LEAVES.BY_STAFF(staffId)}?page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!staffId,
    });
}

export function useLeaveMutations() {
    const queryClient = useQueryClient();

    const applyLeave = useMutation({
        mutationFn: async (data: LeaveRequest) => {
            const response = await httpClient.post<Leave>(API_ENDPOINTS.LEAVES.APPLY, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['leaves'] });
        },
    });

    const approveLeave = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: LeaveApprovalRequest }) => {
            const response = await httpClient.post<Leave>(API_ENDPOINTS.LEAVES.APPROVE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['leaves'] });
        },
    });

    const rejectLeave = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: LeaveRejectionRequest }) => {
            const response = await httpClient.post<Leave>(API_ENDPOINTS.LEAVES.REJECT(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['leaves'] });
        },
    });

    const cancelLeave = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.LEAVES.CANCEL(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['leaves'] });
        },
    });

    return {
        applyLeave: applyLeave.mutate,
        approveLeave: approveLeave.mutate,
        rejectLeave: rejectLeave.mutate,
        cancelLeave: cancelLeave.mutate,
        isApplying: applyLeave.isPending,
        isApproving: approveLeave.isPending,
        isRejecting: rejectLeave.isPending,
        applyError: applyLeave.error,
    };
}

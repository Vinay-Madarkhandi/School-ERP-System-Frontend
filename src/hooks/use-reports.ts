'use client';

import { useQuery } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import {
    DashboardStats,
    AttendanceReportData,
    AcademicReportData,
    FinancialReportData,
    Report,
} from '@/types/reports';

export function useDashboardStats(schoolId: string) {
    return useQuery({
        queryKey: ['dashboard', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<DashboardStats>(
                `${API_ENDPOINTS.REPORTS.DASHBOARD}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
        staleTime: 5 * 60 * 1000,
    });
}

export function useAttendanceReport(
    schoolId: string,
    startDate: string,
    endDate: string,
    generatedBy: string,
    generatedByName: string,
    enabled: boolean = false
) {
    return useQuery({
        queryKey: ['report', 'attendance', schoolId, startDate, endDate],
        queryFn: async () => {
            const response = await httpClient.get<AttendanceReportData>(
                `${API_ENDPOINTS.REPORTS.ATTENDANCE}?schoolId=${schoolId}&startDate=${startDate}&endDate=${endDate}&generatedBy=${generatedBy}&generatedByName=${generatedByName}`
            );
            return response;
        },
        enabled: enabled && !!schoolId && !!startDate && !!endDate,
    });
}

export function useAcademicReport(
    schoolId: string,
    academicYear: string,
    generatedBy: string,
    generatedByName: string,
    enabled: boolean = false
) {
    return useQuery({
        queryKey: ['report', 'academic', schoolId, academicYear],
        queryFn: async () => {
            const response = await httpClient.get<AcademicReportData>(
                `${API_ENDPOINTS.REPORTS.ACADEMIC}?schoolId=${schoolId}&academicYear=${academicYear}&generatedBy=${generatedBy}&generatedByName=${generatedByName}`
            );
            return response;
        },
        enabled: enabled && !!schoolId && !!academicYear,
    });
}

export function useFinancialReport(
    schoolId: string,
    reportSubType: string,
    startDate: string,
    endDate: string,
    generatedBy: string,
    generatedByName: string,
    enabled: boolean = false
) {
    return useQuery({
        queryKey: ['report', 'financial', schoolId, reportSubType, startDate, endDate],
        queryFn: async () => {
            const response = await httpClient.get<FinancialReportData>(
                `${API_ENDPOINTS.REPORTS.FINANCIAL}?schoolId=${schoolId}&reportSubType=${reportSubType}&startDate=${startDate}&endDate=${endDate}&generatedBy=${generatedBy}&generatedByName=${generatedByName}`
            );
            return response;
        },
        enabled: enabled && !!schoolId && !!reportSubType && !!startDate && !!endDate,
    });
}

export function useReports(schoolId: string) {
    return useQuery({
        queryKey: ['reports', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Report[]>(
                `${API_ENDPOINTS.REPORTS.ALL_REPORTS}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

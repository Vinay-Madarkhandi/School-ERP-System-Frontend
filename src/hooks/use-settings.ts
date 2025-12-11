'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import {
    SchoolSettings,
    SchoolSettingsRequest,
    AcademicYear,
    AcademicYearRequest,
    SchoolClass,
    ClassRequest,
    Subject,
    SubjectRequest,
} from '@/types/settings';

export function useSchoolSettings(schoolId: string) {
    return useQuery({
        queryKey: ['schoolSettings', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<SchoolSettings>(
                `${API_ENDPOINTS.SETTINGS.SCHOOL}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useAcademicYears(schoolId: string) {
    return useQuery({
        queryKey: ['academicYears', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<AcademicYear[]>(
                `${API_ENDPOINTS.SETTINGS.ACADEMIC_YEARS}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useClasses(schoolId: string) {
    return useQuery({
        queryKey: ['classes', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<SchoolClass[]>(
                `${API_ENDPOINTS.SETTINGS.CLASSES}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useSubjects(schoolId: string) {
    return useQuery({
        queryKey: ['subjects', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Subject[]>(
                `${API_ENDPOINTS.SETTINGS.SUBJECTS}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useSettingsMutations() {
    const queryClient = useQueryClient();

    const updateSchoolSettings = useMutation({
        mutationFn: async (data: SchoolSettingsRequest) => {
            const response = await httpClient.put<SchoolSettings>(
                API_ENDPOINTS.SETTINGS.UPDATE_SCHOOL,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['schoolSettings'] });
        },
    });

    const createAcademicYear = useMutation({
        mutationFn: async (data: AcademicYearRequest) => {
            const response = await httpClient.post<AcademicYear>(
                API_ENDPOINTS.SETTINGS.CREATE_ACADEMIC_YEAR,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['academicYears'] });
        },
    });

    const createClass = useMutation({
        mutationFn: async (data: ClassRequest) => {
            const response = await httpClient.post<SchoolClass>(
                API_ENDPOINTS.SETTINGS.CREATE_CLASS,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['classes'] });
        },
    });

    const createSubject = useMutation({
        mutationFn: async (data: SubjectRequest) => {
            const response = await httpClient.post<Subject>(
                API_ENDPOINTS.SETTINGS.CREATE_SUBJECT,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['subjects'] });
        },
    });

    return {
        updateSchoolSettings,
        createAcademicYear,
        createClass,
        createSubject,
        isUpdatingSettings: updateSchoolSettings.isPending,
        isCreatingAcademicYear: createAcademicYear.isPending,
        isCreatingClass: createClass.isPending,
        isCreatingSubject: createSubject.isPending,
    };
}

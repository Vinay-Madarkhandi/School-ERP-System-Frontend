'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import {
    PTAMeeting,
    PTAMeetingRequest,
    MeetingAttendance,
    MeetingAttendanceRequest,
    MeetingAgenda,
    MeetingAgendaRequest,
    MeetingStatus,
} from '@/types/pta';

export function usePTAMeetings(schoolId: string) {
    return useQuery({
        queryKey: ['pta', 'meetings', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<PTAMeeting[]>(
                `${API_ENDPOINTS.PTA.MEETINGS.BASE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function usePTAMeeting(id: string) {
    return useQuery({
        queryKey: ['pta', 'meeting', id],
        queryFn: async () => {
            const response = await httpClient.get<PTAMeeting>(API_ENDPOINTS.PTA.MEETINGS.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useUpcomingMeetings(schoolId: string) {
    return useQuery({
        queryKey: ['pta', 'meetings', 'upcoming', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<PTAMeeting[]>(
                `${API_ENDPOINTS.PTA.MEETINGS.UPCOMING}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useMeetingAttendance(meetingId: string) {
    return useQuery({
        queryKey: ['pta', 'attendance', meetingId],
        queryFn: async () => {
            const response = await httpClient.get<MeetingAttendance[]>(
                API_ENDPOINTS.PTA.ATTENDANCE.BY_MEETING(meetingId)
            );
            return response;
        },
        enabled: !!meetingId,
    });
}

export function useMeetingAgendas(meetingId: string) {
    return useQuery({
        queryKey: ['pta', 'agenda', meetingId],
        queryFn: async () => {
            const response = await httpClient.get<MeetingAgenda[]>(
                API_ENDPOINTS.PTA.AGENDA.BY_MEETING(meetingId)
            );
            return response;
        },
        enabled: !!meetingId,
    });
}

export function usePTAMutations() {
    const queryClient = useQueryClient();

    const createMeeting = useMutation({
        mutationFn: async ({ data, createdBy }: { data: PTAMeetingRequest; createdBy: string }) => {
            const response = await httpClient.post<PTAMeeting>(
                `${API_ENDPOINTS.PTA.MEETINGS.CREATE}?createdBy=${createdBy}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pta', 'meetings'] });
        },
    });

    const updateMeeting = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: PTAMeetingRequest }) => {
            const response = await httpClient.put<PTAMeeting>(API_ENDPOINTS.PTA.MEETINGS.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pta', 'meetings'] });
        },
    });

    const updateMeetingStatus = useMutation({
        mutationFn: async ({ id, status }: { id: string; status: MeetingStatus }) => {
            await httpClient.put(`${API_ENDPOINTS.PTA.MEETINGS.UPDATE_STATUS(id)}?status=${status}`, {});
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pta', 'meetings'] });
        },
    });

    const deleteMeeting = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.PTA.MEETINGS.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pta', 'meetings'] });
        },
    });

    const markAttendance = useMutation({
        mutationFn: async ({ meetingId, data }: { meetingId: string; data: MeetingAttendanceRequest }) => {
            const response = await httpClient.post<MeetingAttendance>(
                API_ENDPOINTS.PTA.ATTENDANCE.MARK(meetingId),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pta', 'attendance'] });
            queryClient.invalidateQueries({ queryKey: ['pta', 'meetings'] });
        },
    });

    const addAgenda = useMutation({
        mutationFn: async ({ meetingId, data }: { meetingId: string; data: MeetingAgendaRequest }) => {
            const response = await httpClient.post<MeetingAgenda>(
                API_ENDPOINTS.PTA.AGENDA.ADD(meetingId),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pta', 'agenda'] });
        },
    });

    const updateAgenda = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: MeetingAgendaRequest }) => {
            const response = await httpClient.put<MeetingAgenda>(API_ENDPOINTS.PTA.AGENDA.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pta', 'agenda'] });
        },
    });

    const deleteAgenda = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.PTA.AGENDA.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pta', 'agenda'] });
        },
    });

    return {
        createMeeting,
        updateMeeting,
        updateMeetingStatus,
        deleteMeeting,
        markAttendance,
        addAgenda,
        updateAgenda,
        deleteAgenda,
        isCreatingMeeting: createMeeting.isPending,
        isUpdatingMeeting: updateMeeting.isPending,
        isUpdatingStatus: updateMeetingStatus.isPending,
        isDeletingMeeting: deleteMeeting.isPending,
        isMarkingAttendance: markAttendance.isPending,
        isAddingAgenda: addAgenda.isPending,
        isUpdatingAgenda: updateAgenda.isPending,
        isDeletingAgenda: deleteAgenda.isPending,
    };
}

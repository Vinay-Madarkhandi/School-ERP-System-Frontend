'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import {
    Notification,
    NotificationRequest,
    BroadcastNotification,
    BroadcastNotificationRequest,
    NotificationPreference,
    NotificationPreferenceRequest,
} from '@/types/notification';

export function useNotifications(userId: string, page: number = 0, size: number = 20) {
    return useQuery({
        queryKey: ['notifications', userId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<{ content: Notification[] }>(
                `${API_ENDPOINTS.NOTIFICATIONS.BASE}?userId=${userId}&page=${page}&size=${size}`
            );
            return response.content;
        },
        enabled: !!userId,
    });
}

export function useUnreadNotifications(userId: string) {
    return useQuery({
        queryKey: ['notifications', 'unread', userId],
        queryFn: async () => {
            const response = await httpClient.get<Notification[]>(
                `${API_ENDPOINTS.NOTIFICATIONS.UNREAD}?userId=${userId}`
            );
            return response;
        },
        enabled: !!userId,
        refetchInterval: 30000,
    });
}

export function useUnreadCount(userId: string) {
    return useQuery({
        queryKey: ['notifications', 'unread', 'count', userId],
        queryFn: async () => {
            const response = await httpClient.get<number>(
                `${API_ENDPOINTS.NOTIFICATIONS.UNREAD_COUNT}?userId=${userId}`
            );
            return response;
        },
        enabled: !!userId,
        refetchInterval: 30000,
    });
}

export function useBroadcastNotifications(schoolId: string) {
    return useQuery({
        queryKey: ['notifications', 'broadcast', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<BroadcastNotification[]>(
                `${API_ENDPOINTS.NOTIFICATIONS.BROADCAST}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useNotificationPreferences(userId: string) {
    return useQuery({
        queryKey: ['notifications', 'preferences', userId],
        queryFn: async () => {
            const response = await httpClient.get<NotificationPreference[]>(
                `${API_ENDPOINTS.NOTIFICATIONS.PREFERENCES}?userId=${userId}`
            );
            return response;
        },
        enabled: !!userId,
    });
}

export function useNotificationMutations() {
    const queryClient = useQueryClient();

    const createNotification = useMutation({
        mutationFn: async (data: NotificationRequest) => {
            const response = await httpClient.post<Notification>(API_ENDPOINTS.NOTIFICATIONS.CREATE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
        },
    });

    const markAsRead = useMutation({
        mutationFn: async (notificationId: string) => {
            await httpClient.put(API_ENDPOINTS.NOTIFICATIONS.MARK_READ(notificationId), {});
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
        },
    });

    const markAllAsRead = useMutation({
        mutationFn: async (userId: string) => {
            await httpClient.put(`${API_ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ}?userId=${userId}`, {});
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
        },
    });

    const deleteNotification = useMutation({
        mutationFn: async (notificationId: string) => {
            await httpClient.delete(API_ENDPOINTS.NOTIFICATIONS.DELETE(notificationId));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
        },
    });

    const createBroadcast = useMutation({
        mutationFn: async (data: BroadcastNotificationRequest) => {
            const response = await httpClient.post<BroadcastNotification>(
                API_ENDPOINTS.NOTIFICATIONS.BROADCAST,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications', 'broadcast'] });
        },
    });

    const savePreference = useMutation({
        mutationFn: async (data: NotificationPreferenceRequest) => {
            const response = await httpClient.post<NotificationPreference>(
                API_ENDPOINTS.NOTIFICATIONS.PREFERENCES,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications', 'preferences'] });
        },
    });

    return {
        createNotification,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        createBroadcast,
        savePreference,
        isCreatingNotification: createNotification.isPending,
        isMarkingAsRead: markAsRead.isPending,
        isMarkingAllAsRead: markAllAsRead.isPending,
        isDeletingNotification: deleteNotification.isPending,
        isCreatingBroadcast: createBroadcast.isPending,
        isSavingPreference: savePreference.isPending,
    };
}

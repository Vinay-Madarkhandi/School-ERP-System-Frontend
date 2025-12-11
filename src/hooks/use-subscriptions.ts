'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { Subscription, SubscriptionRequest } from '@/types/school';

export function useSubscription(schoolId: string) {
    return useQuery({
        queryKey: ['subscription', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Subscription>(
                API_ENDPOINTS.SCHOOLS.SUBSCRIPTION(schoolId)
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useSubscriptionMutations() {
    const queryClient = useQueryClient();

    const createSubscription = useMutation({
        mutationFn: async ({ schoolId, data }: { schoolId: string; data: SubscriptionRequest }) => {
            const response = await httpClient.post<Subscription>(
                API_ENDPOINTS.SCHOOLS.SUBSCRIPTION(schoolId),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['subscription'] });
        },
    });

    const updateSubscription = useMutation({
        mutationFn: async ({ schoolId, data }: { schoolId: string; data: SubscriptionRequest }) => {
            const response = await httpClient.put<Subscription>(
                API_ENDPOINTS.SCHOOLS.SUBSCRIPTION(schoolId),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['subscription'] });
        },
    });

    const activateSubscription = useMutation({
        mutationFn: async (schoolId: string) => {
            const response = await httpClient.put<Subscription>(
                API_ENDPOINTS.SCHOOLS.SUBSCRIPTION_ACTIVATE(schoolId)
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['subscription'] });
        },
    });

    const cancelSubscription = useMutation({
        mutationFn: async ({ schoolId, reason }: { schoolId: string; reason?: string }) => {
            const url = reason
                ? `${API_ENDPOINTS.SCHOOLS.SUBSCRIPTION_CANCEL(schoolId)}?reason=${encodeURIComponent(reason)}`
                : API_ENDPOINTS.SCHOOLS.SUBSCRIPTION_CANCEL(schoolId);
            const response = await httpClient.put<Subscription>(url);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['subscription'] });
        },
    });

    return {
        createSubscription: createSubscription.mutate,
        updateSubscription: updateSubscription.mutate,
        activateSubscription: activateSubscription.mutate,
        cancelSubscription: cancelSubscription.mutate,
        isCreating: createSubscription.isPending,
        isUpdating: updateSubscription.isPending,
    };
}

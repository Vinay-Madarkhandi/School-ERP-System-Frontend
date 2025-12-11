'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { Campaign, CampaignRequest, CampaignAnalytics } from '@/types/campaign';
import { PaginatedResponse } from '@/types/school';

export function useCampaigns(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['campaigns', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Campaign>>(
                `${API_ENDPOINTS.CAMPAIGNS.BASE}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useCampaign(id: string) {
    return useQuery({
        queryKey: ['campaign', id],
        queryFn: async () => {
            const response = await httpClient.get<Campaign>(
                API_ENDPOINTS.CAMPAIGNS.BY_ID(id)
            );
            return response;
        },
        enabled: !!id,
    });
}

export function useActiveCampaigns(schoolId: string) {
    return useQuery({
        queryKey: ['campaigns', 'active', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Campaign[]>(
                `${API_ENDPOINTS.CAMPAIGNS.ACTIVE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useCampaignAnalytics(schoolId: string) {
    return useQuery({
        queryKey: ['campaigns', 'analytics', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<CampaignAnalytics>(
                `${API_ENDPOINTS.CAMPAIGNS.ANALYTICS}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useCampaignMutations() {
    const queryClient = useQueryClient();

    const createCampaign = useMutation({
        mutationFn: async (data: CampaignRequest) => {
            const response = await httpClient.post<Campaign>(API_ENDPOINTS.CAMPAIGNS.BASE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['campaigns'] });
        },
    });

    const executeCampaign = useMutation({
        mutationFn: async (id: string) => {
            const response = await httpClient.post<Campaign>(API_ENDPOINTS.CAMPAIGNS.EXECUTE(id), {});
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['campaigns'] });
            queryClient.invalidateQueries({ queryKey: ['fees'] });
        },
    });

    const completeCampaign = useMutation({
        mutationFn: async (id: string) => {
            const response = await httpClient.post<Campaign>(API_ENDPOINTS.CAMPAIGNS.COMPLETE(id), {});
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['campaigns'] });
        },
    });

    return {
        createCampaign: createCampaign.mutate,
        executeCampaign: executeCampaign.mutate,
        completeCampaign: completeCampaign.mutate,
        isCreating: createCampaign.isPending,
        isExecuting: executeCampaign.isPending,
        isCompleting: completeCampaign.isPending,
        createError: createCampaign.error,
    };
}

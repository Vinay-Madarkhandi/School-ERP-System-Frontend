'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import {
    Asset,
    AssetRequest,
    AssetAllocation,
    AssetAllocationRequest,
    MaintenanceSchedule,
    MaintenanceScheduleRequest,
    AssetCategory,
    AssetStatus,
    MaintenanceStatus,
    AssetCondition,
} from '@/types/inventory';

export function useAssets(schoolId: string) {
    return useQuery({
        queryKey: ['assets', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Asset[]>(
                `${API_ENDPOINTS.INVENTORY.ASSETS.BASE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useAsset(id: string) {
    return useQuery({
        queryKey: ['asset', id],
        queryFn: async () => {
            const response = await httpClient.get<Asset>(API_ENDPOINTS.INVENTORY.ASSETS.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useAvailableAssets(schoolId: string) {
    return useQuery({
        queryKey: ['assets', 'available', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Asset[]>(
                `${API_ENDPOINTS.INVENTORY.ASSETS.AVAILABLE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useAssetsByCategory(schoolId: string, category: AssetCategory) {
    return useQuery({
        queryKey: ['assets', 'category', schoolId, category],
        queryFn: async () => {
            const response = await httpClient.get<Asset[]>(
                `${API_ENDPOINTS.INVENTORY.ASSETS.BY_CATEGORY(category)}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId && !!category,
    });
}

export function useAllocations(schoolId: string) {
    return useQuery({
        queryKey: ['allocations', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<AssetAllocation[]>(
                `${API_ENDPOINTS.INVENTORY.ALLOCATIONS.BASE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useUserAllocations(userId: string) {
    return useQuery({
        queryKey: ['allocations', 'user', userId],
        queryFn: async () => {
            const response = await httpClient.get<AssetAllocation[]>(
                API_ENDPOINTS.INVENTORY.ALLOCATIONS.BY_USER(userId)
            );
            return response;
        },
        enabled: !!userId,
    });
}

export function useMaintenanceSchedules(schoolId: string) {
    return useQuery({
        queryKey: ['maintenance', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<MaintenanceSchedule[]>(
                `${API_ENDPOINTS.INVENTORY.MAINTENANCE.BASE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useUpcomingMaintenance(schoolId: string, days: number = 30) {
    return useQuery({
        queryKey: ['maintenance', 'upcoming', schoolId, days],
        queryFn: async () => {
            const response = await httpClient.get<MaintenanceSchedule[]>(
                `${API_ENDPOINTS.INVENTORY.MAINTENANCE.UPCOMING}?schoolId=${schoolId}&days=${days}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useInventoryMutations() {
    const queryClient = useQueryClient();

    const createAsset = useMutation({
        mutationFn: async ({ data, addedBy }: { data: AssetRequest; addedBy: string }) => {
            const response = await httpClient.post<Asset>(
                `${API_ENDPOINTS.INVENTORY.ASSETS.CREATE}?addedBy=${addedBy}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assets'] });
        },
    });

    const updateAsset = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: AssetRequest }) => {
            const response = await httpClient.put<Asset>(API_ENDPOINTS.INVENTORY.ASSETS.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assets'] });
        },
    });

    const deleteAsset = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.INVENTORY.ASSETS.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assets'] });
        },
    });

    const allocateAsset = useMutation({
        mutationFn: async (data: AssetAllocationRequest) => {
            const response = await httpClient.post<AssetAllocation>(API_ENDPOINTS.INVENTORY.ALLOCATE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assets'] });
            queryClient.invalidateQueries({ queryKey: ['allocations'] });
        },
    });

    const returnAsset = useMutation({
        mutationFn: async ({
            id,
            returnedBy,
            conditionOnReturn,
            remarks,
        }: {
            id: string;
            returnedBy: string;
            conditionOnReturn: AssetCondition;
            remarks?: string;
        }) => {
            const params = new URLSearchParams({
                returnedBy,
                conditionOnReturn,
            });
            if (remarks) {
                params.append('remarks', remarks);
            }
            const response = await httpClient.post<AssetAllocation>(
                `${API_ENDPOINTS.INVENTORY.ALLOCATIONS.RETURN(id)}?${params.toString()}`,
                {}
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assets'] });
            queryClient.invalidateQueries({ queryKey: ['allocations'] });
        },
    });

    const scheduleMaintenance = useMutation({
        mutationFn: async ({ data, createdBy }: { data: MaintenanceScheduleRequest; createdBy: string }) => {
            const response = await httpClient.post<MaintenanceSchedule>(
                `${API_ENDPOINTS.INVENTORY.MAINTENANCE.BASE}?createdBy=${createdBy}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['maintenance'] });
            queryClient.invalidateQueries({ queryKey: ['assets'] });
        },
    });

    const updateMaintenanceStatus = useMutation({
        mutationFn: async ({
            id,
            status,
            workPerformed,
            partsReplaced,
            conditionAfter,
        }: {
            id: string;
            status: MaintenanceStatus;
            workPerformed?: string;
            partsReplaced?: string;
            conditionAfter?: AssetCondition;
        }) => {
            const params = new URLSearchParams({ status });
            if (workPerformed) params.append('workPerformed', workPerformed);
            if (partsReplaced) params.append('partsReplaced', partsReplaced);
            if (conditionAfter) params.append('conditionAfter', conditionAfter);

            const response = await httpClient.put<MaintenanceSchedule>(
                `${API_ENDPOINTS.INVENTORY.MAINTENANCE.UPDATE_STATUS(id)}?${params.toString()}`,
                {}
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['maintenance'] });
            queryClient.invalidateQueries({ queryKey: ['assets'] });
        },
    });

    return {
        createAsset,
        updateAsset,
        deleteAsset,
        allocateAsset,
        returnAsset,
        scheduleMaintenance,
        updateMaintenanceStatus,
        isCreatingAsset: createAsset.isPending,
        isUpdatingAsset: updateAsset.isPending,
        isDeletingAsset: deleteAsset.isPending,
        isAllocatingAsset: allocateAsset.isPending,
        isReturningAsset: returnAsset.isPending,
        isSchedulingMaintenance: scheduleMaintenance.isPending,
        isUpdatingMaintenanceStatus: updateMaintenanceStatus.isPending,
    };
}

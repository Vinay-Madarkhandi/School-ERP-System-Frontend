'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { Bus, BusRequest, Route, RouteRequest, GPSTracking, BusStatus } from '@/types/transport';

export function useBuses(schoolId: string) {
    return useQuery({
        queryKey: ['buses', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Bus[]>(
                `${API_ENDPOINTS.TRANSPORT.BUSES.BASE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useBus(id: string) {
    return useQuery({
        queryKey: ['bus', id],
        queryFn: async () => {
            const response = await httpClient.get<Bus>(API_ENDPOINTS.TRANSPORT.BUSES.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useAvailableBuses(schoolId: string) {
    return useQuery({
        queryKey: ['buses', 'available', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Bus[]>(
                `${API_ENDPOINTS.TRANSPORT.BUSES.AVAILABLE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useRoutes(schoolId: string) {
    return useQuery({
        queryKey: ['routes', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Route[]>(
                `${API_ENDPOINTS.TRANSPORT.ROUTES.BASE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useRoute(id: string) {
    return useQuery({
        queryKey: ['route', id],
        queryFn: async () => {
            const response = await httpClient.get<Route>(API_ENDPOINTS.TRANSPORT.ROUTES.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useBusTracking(busId: string) {
    return useQuery({
        queryKey: ['tracking', busId],
        queryFn: async () => {
            const response = await httpClient.get<GPSTracking>(API_ENDPOINTS.TRANSPORT.TRACKING.BY_BUS(busId));
            return response;
        },
        enabled: !!busId,
        refetchInterval: 5000,
    });
}

export function useRecentTracking(busId: string, limit = 50) {
    return useQuery({
        queryKey: ['tracking', 'recent', busId, limit],
        queryFn: async () => {
            const response = await httpClient.get<GPSTracking[]>(
                `${API_ENDPOINTS.TRANSPORT.TRACKING.RECENT(busId)}?limit=${limit}`
            );
            return response;
        },
        enabled: !!busId,
    });
}

export function useTransportMutations() {
    const queryClient = useQueryClient();

    const createBus = useMutation({
        mutationFn: async ({ data, createdBy }: { data: BusRequest; createdBy: string }) => {
            const response = await httpClient.post<Bus>(
                `${API_ENDPOINTS.TRANSPORT.BUSES.CREATE}?createdBy=${createdBy}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['buses'] });
        },
    });

    const updateBus = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: BusRequest }) => {
            const response = await httpClient.put<Bus>(API_ENDPOINTS.TRANSPORT.BUSES.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['buses'] });
        },
    });

    const deleteBus = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.TRANSPORT.BUSES.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['buses'] });
        },
    });

    const createRoute = useMutation({
        mutationFn: async ({ data, createdBy }: { data: RouteRequest; createdBy: string }) => {
            const response = await httpClient.post<Route>(
                `${API_ENDPOINTS.TRANSPORT.ROUTES.CREATE}?createdBy=${createdBy}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['routes'] });
        },
    });

    const updateRoute = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: RouteRequest }) => {
            const response = await httpClient.put<Route>(API_ENDPOINTS.TRANSPORT.ROUTES.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['routes'] });
        },
    });

    const deleteRoute = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.TRANSPORT.ROUTES.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['routes'] });
        },
    });

    return {
        createBus,
        updateBus,
        deleteBus,
        createRoute,
        updateRoute,
        deleteRoute,
        isCreatingBus: createBus.isPending,
        isUpdatingBus: updateBus.isPending,
        isDeletingBus: deleteBus.isPending,
        isCreatingRoute: createRoute.isPending,
        isUpdatingRoute: updateRoute.isPending,
        isDeletingRoute: deleteRoute.isPending,
    };
}

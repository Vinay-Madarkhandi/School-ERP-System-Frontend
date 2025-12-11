'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { BillingSession, SessionRequest, SessionCloseRequest, BillingItem, ItemRequest, Bill, BillRequest, PaymentRequest, DailyReport } from '@/types/billing';
import { PaginatedResponse } from '@/types/school';

export function useSessions(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['billingSessions', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<BillingSession>>(
                `${API_ENDPOINTS.COUNTER_BILLING.SESSIONS}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useSession(id: string) {
    return useQuery({
        queryKey: ['billingSession', id],
        queryFn: async () => {
            const response = await httpClient.get<BillingSession>(
                API_ENDPOINTS.COUNTER_BILLING.SESSION_BY_ID(id)
            );
            return response;
        },
        enabled: !!id,
    });
}

export function useItems(schoolId: string) {
    return useQuery({
        queryKey: ['billingItems', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<BillingItem[]>(
                `${API_ENDPOINTS.COUNTER_BILLING.ITEMS}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useSearchItems(schoolId: string, query: string) {
    return useQuery({
        queryKey: ['billingItems', 'search', schoolId, query],
        queryFn: async () => {
            const response = await httpClient.get<BillingItem[]>(
                `${API_ENDPOINTS.COUNTER_BILLING.ITEMS_SEARCH}?schoolId=${schoolId}&query=${query}`
            );
            return response;
        },
        enabled: !!schoolId && !!query && query.length > 0,
    });
}

export function useBills(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['bills', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<Bill>>(
                `${API_ENDPOINTS.COUNTER_BILLING.BILLS}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useBill(id: string) {
    return useQuery({
        queryKey: ['bill', id],
        queryFn: async () => {
            const response = await httpClient.get<Bill>(
                API_ENDPOINTS.COUNTER_BILLING.BILL_BY_ID(id)
            );
            return response;
        },
        enabled: !!id,
    });
}

export function useDailyReport(schoolId: string, date: string) {
    return useQuery({
        queryKey: ['dailyReport', schoolId, date],
        queryFn: async () => {
            const response = await httpClient.get<DailyReport>(
                `${API_ENDPOINTS.COUNTER_BILLING.DAILY_REPORT}?schoolId=${schoolId}&date=${date}`
            );
            return response;
        },
        enabled: !!schoolId && !!date,
    });
}

export function useBillingMutations() {
    const queryClient = useQueryClient();

    const openSession = useMutation({
        mutationFn: async (data: SessionRequest) => {
            const response = await httpClient.post<BillingSession>(API_ENDPOINTS.COUNTER_BILLING.SESSIONS, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['billingSessions'] });
        },
    });

    const closeSession = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: SessionCloseRequest }) => {
            const response = await httpClient.post<BillingSession>(
                API_ENDPOINTS.COUNTER_BILLING.CLOSE_SESSION(id),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['billingSessions'] });
            queryClient.invalidateQueries({ queryKey: ['bills'] });
        },
    });

    const createItem = useMutation({
        mutationFn: async (data: ItemRequest) => {
            const response = await httpClient.post<BillingItem>(API_ENDPOINTS.COUNTER_BILLING.ITEMS, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['billingItems'] });
        },
    });

    const updateItem = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: ItemRequest }) => {
            const response = await httpClient.put<BillingItem>(
                API_ENDPOINTS.COUNTER_BILLING.ITEM_BY_ID(id),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['billingItems'] });
        },
    });

    const createBill = useMutation({
        mutationFn: async (data: BillRequest) => {
            const response = await httpClient.post<Bill>(API_ENDPOINTS.COUNTER_BILLING.BILLS, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['bills'] });
            queryClient.invalidateQueries({ queryKey: ['billingSessions'] });
            queryClient.invalidateQueries({ queryKey: ['billingItems'] });
        },
    });

    const processPayment = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: PaymentRequest }) => {
            const response = await httpClient.post<Bill>(
                API_ENDPOINTS.COUNTER_BILLING.PROCESS_PAYMENT(id),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['bills'] });
            queryClient.invalidateQueries({ queryKey: ['billingSessions'] });
        },
    });

    return {
        openSession: openSession.mutate,
        closeSession: closeSession.mutate,
        createItem: createItem.mutate,
        updateItem: updateItem.mutate,
        createBill: createBill.mutate,
        processPayment: processPayment.mutate,
        isOpeningSession: openSession.isPending,
        isClosingSession: closeSession.isPending,
        isCreatingItem: createItem.isPending,
        isCreatingBill: createBill.isPending,
        isProcessingPayment: processPayment.isPending,
    };
}

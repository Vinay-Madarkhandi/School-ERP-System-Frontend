'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { FeePackage, FeePackageRequest, FeeAssignment, FeeAssignmentRequest, Payment, PaymentRequest, OnlinePaymentRequest, Receipt } from '@/types/fee';
import { PaginatedResponse } from '@/types/school';

export function useFeePackages(schoolId: string, page = 0, size = 20) {
    return useQuery({
        queryKey: ['feePackages', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<PaginatedResponse<FeePackage>>(
                `${API_ENDPOINTS.FEES.PACKAGES}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useActiveFeePackages(schoolId: string, academicYear: string) {
    return useQuery({
        queryKey: ['feePackages', 'active', schoolId, academicYear],
        queryFn: async () => {
            const response = await httpClient.get<FeePackage[]>(
                `${API_ENDPOINTS.FEES.ACTIVE_PACKAGES}?schoolId=${schoolId}&academicYear=${academicYear}`
            );
            return response;
        },
        enabled: !!schoolId && !!academicYear,
    });
}

export function useStudentFees(studentId: string) {
    return useQuery({
        queryKey: ['fees', 'student', studentId],
        queryFn: async () => {
            const response = await httpClient.get<FeeAssignment[]>(
                API_ENDPOINTS.FEES.STUDENT_FEES(studentId)
            );
            return response;
        },
        enabled: !!studentId,
    });
}

export function useStudentPendingAmount(studentId: string) {
    return useQuery({
        queryKey: ['fees', 'pending', studentId],
        queryFn: async () => {
            const response = await httpClient.get<number>(
                API_ENDPOINTS.FEES.STUDENT_PENDING(studentId)
            );
            return response;
        },
        enabled: !!studentId,
    });
}

export function useReceipt(id: string) {
    return useQuery({
        queryKey: ['receipt', id],
        queryFn: async () => {
            const response = await httpClient.get<Receipt>(
                API_ENDPOINTS.FEES.RECEIPTS_BY_ID(id)
            );
            return response;
        },
        enabled: !!id,
    });
}

export function useFeeMutations() {
    const queryClient = useQueryClient();

    const createFeePackage = useMutation({
        mutationFn: async (data: FeePackageRequest) => {
            const response = await httpClient.post<FeePackage>(API_ENDPOINTS.FEES.PACKAGES, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['feePackages'] });
        },
    });

    const assignFee = useMutation({
        mutationFn: async (data: FeeAssignmentRequest) => {
            const response = await httpClient.post<FeeAssignment>(API_ENDPOINTS.FEES.ASSIGNMENTS, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['fees'] });
        },
    });

    const collectPayment = useMutation({
        mutationFn: async (data: PaymentRequest) => {
            const response = await httpClient.post<Payment>(API_ENDPOINTS.FEES.PAYMENTS, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['fees'] });
            queryClient.invalidateQueries({ queryKey: ['payments'] });
        },
    });

    const initiateOnlinePayment = useMutation({
        mutationFn: async (data: OnlinePaymentRequest) => {
            const response = await httpClient.post<Payment>(API_ENDPOINTS.FEES.ONLINE_PAYMENT, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['fees'] });
        },
    });

    return {
        createFeePackage: createFeePackage.mutate,
        assignFee: assignFee.mutate,
        collectPayment: collectPayment.mutate,
        initiateOnlinePayment: initiateOnlinePayment.mutate,
        isCreating: createFeePackage.isPending,
        isAssigning: assignFee.isPending,
        isCollecting: collectPayment.isPending,
        isInitiating: initiateOnlinePayment.isPending,
        createError: createFeePackage.error,
        assignError: assignFee.error,
    };
}

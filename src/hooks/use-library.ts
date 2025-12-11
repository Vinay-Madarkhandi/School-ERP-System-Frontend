'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import {
    Book,
    BookRequest,
    BookIssue,
    BookIssueRequest,
    BookReturnRequest,
    BookReservation,
    BookReservationRequest,
    LibraryFine,
} from '@/types/library';

export function useBooks(schoolId: string) {
    return useQuery({
        queryKey: ['books', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Book[]>(
                `${API_ENDPOINTS.LIBRARY.BOOKS.BASE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useBook(id: string) {
    return useQuery({
        queryKey: ['book', id],
        queryFn: async () => {
            const response = await httpClient.get<Book>(API_ENDPOINTS.LIBRARY.BOOKS.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useAvailableBooks(schoolId: string) {
    return useQuery({
        queryKey: ['books', 'available', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Book[]>(
                `${API_ENDPOINTS.LIBRARY.BOOKS.AVAILABLE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useIssuedBooks(studentId: string) {
    return useQuery({
        queryKey: ['issued-books', studentId],
        queryFn: async () => {
            const response = await httpClient.get<BookIssue[]>(API_ENDPOINTS.LIBRARY.ISSUED(studentId));
            return response;
        },
        enabled: !!studentId,
    });
}

export function useOverdueBooks(schoolId: string) {
    return useQuery({
        queryKey: ['overdue-books', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<BookIssue[]>(
                `${API_ENDPOINTS.LIBRARY.OVERDUE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useStudentReservations(studentId: string) {
    return useQuery({
        queryKey: ['reservations', studentId],
        queryFn: async () => {
            const response = await httpClient.get<BookReservation[]>(
                API_ENDPOINTS.LIBRARY.RESERVATIONS(studentId)
            );
            return response;
        },
        enabled: !!studentId,
    });
}

export function useStudentFines(studentId: string) {
    return useQuery({
        queryKey: ['fines', studentId],
        queryFn: async () => {
            const response = await httpClient.get<LibraryFine[]>(
                API_ENDPOINTS.LIBRARY.FINES.BY_STUDENT(studentId)
            );
            return response;
        },
        enabled: !!studentId,
    });
}

export function usePendingFines(schoolId: string) {
    return useQuery({
        queryKey: ['fines', 'pending', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<LibraryFine[]>(
                `${API_ENDPOINTS.LIBRARY.FINES.PENDING}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useLibraryMutations() {
    const queryClient = useQueryClient();

    const createBook = useMutation({
        mutationFn: async ({ data, addedBy }: { data: BookRequest; addedBy: string }) => {
            const response = await httpClient.post<Book>(
                `${API_ENDPOINTS.LIBRARY.BOOKS.CREATE}?addedBy=${addedBy}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['books'] });
        },
    });

    const updateBook = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: BookRequest }) => {
            const response = await httpClient.put<Book>(API_ENDPOINTS.LIBRARY.BOOKS.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['books'] });
        },
    });

    const deleteBook = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.LIBRARY.BOOKS.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['books'] });
        },
    });

    const issueBook = useMutation({
        mutationFn: async (data: BookIssueRequest) => {
            const response = await httpClient.post<BookIssue>(API_ENDPOINTS.LIBRARY.ISSUE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['books'] });
            queryClient.invalidateQueries({ queryKey: ['issued-books'] });
        },
    });

    const returnBook = useMutation({
        mutationFn: async (data: BookReturnRequest) => {
            const response = await httpClient.post<BookIssue>(API_ENDPOINTS.LIBRARY.RETURN, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['books'] });
            queryClient.invalidateQueries({ queryKey: ['issued-books'] });
            queryClient.invalidateQueries({ queryKey: ['fines'] });
        },
    });

    const renewBook = useMutation({
        mutationFn: async (issueId: string) => {
            const response = await httpClient.post<BookIssue>(API_ENDPOINTS.LIBRARY.RENEW(issueId), {});
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['issued-books'] });
        },
    });

    const reserveBook = useMutation({
        mutationFn: async (data: BookReservationRequest) => {
            const response = await httpClient.post<BookReservation>(API_ENDPOINTS.LIBRARY.RESERVE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reservations'] });
        },
    });

    const cancelReservation = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.LIBRARY.CANCEL_RESERVATION(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reservations'] });
        },
    });

    const payFine = useMutation({
        mutationFn: async ({
            fineId,
            amount,
            paymentMethod,
            paymentReference,
        }: {
            fineId: string;
            amount: number;
            paymentMethod: string;
            paymentReference?: string;
        }) => {
            const params = new URLSearchParams({
                amount: amount.toString(),
                paymentMethod,
            });
            if (paymentReference) {
                params.append('paymentReference', paymentReference);
            }
            const response = await httpClient.post<LibraryFine>(
                `${API_ENDPOINTS.LIBRARY.FINES.PAY(fineId)}?${params.toString()}`,
                {}
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['fines'] });
        },
    });

    return {
        createBook,
        updateBook,
        deleteBook,
        issueBook,
        returnBook,
        renewBook,
        reserveBook,
        cancelReservation,
        payFine,
        isCreatingBook: createBook.isPending,
        isUpdatingBook: updateBook.isPending,
        isDeletingBook: deleteBook.isPending,
        isIssuingBook: issueBook.isPending,
        isReturningBook: returnBook.isPending,
        isRenewingBook: renewBook.isPending,
        isReservingBook: reserveBook.isPending,
        isCancellingReservation: cancelReservation.isPending,
        isPayingFine: payFine.isPending,
    };
}

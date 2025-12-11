'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import {
    Ticket,
    TicketRequest,
    TicketComment,
    TicketCommentRequest,
    ResolveTicketRequest,
    TicketStatus,
    TicketPriority,
} from '@/types/ticket';

export function useTickets(schoolId: string) {
    return useQuery({
        queryKey: ['tickets', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Ticket[]>(
                `${API_ENDPOINTS.TICKETS.BASE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useTicket(id: string) {
    return useQuery({
        queryKey: ['ticket', id],
        queryFn: async () => {
            const response = await httpClient.get<Ticket>(API_ENDPOINTS.TICKETS.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useMyTickets(reporterId: string) {
    return useQuery({
        queryKey: ['tickets', 'my', reporterId],
        queryFn: async () => {
            const response = await httpClient.get<Ticket[]>(
                `${API_ENDPOINTS.TICKETS.MY_TICKETS}?reporterId=${reporterId}`
            );
            return response;
        },
        enabled: !!reporterId,
    });
}

export function useAssignedTickets(assignedToId: string) {
    return useQuery({
        queryKey: ['tickets', 'assigned', assignedToId],
        queryFn: async () => {
            const response = await httpClient.get<Ticket[]>(
                `${API_ENDPOINTS.TICKETS.ASSIGNED}?assignedToId=${assignedToId}`
            );
            return response;
        },
        enabled: !!assignedToId,
    });
}

export function useTicketComments(ticketId: string) {
    return useQuery({
        queryKey: ['ticket', 'comments', ticketId],
        queryFn: async () => {
            const response = await httpClient.get<TicketComment[]>(
                API_ENDPOINTS.TICKETS.COMMENTS(ticketId)
            );
            return response;
        },
        enabled: !!ticketId,
    });
}

export function useTicketMutations() {
    const queryClient = useQueryClient();

    const createTicket = useMutation({
        mutationFn: async ({ data, createdBy }: { data: TicketRequest; createdBy: string }) => {
            const response = await httpClient.post<Ticket>(
                `${API_ENDPOINTS.TICKETS.CREATE}?createdBy=${createdBy}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
        },
    });

    const updateTicket = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: TicketRequest }) => {
            const response = await httpClient.put<Ticket>(API_ENDPOINTS.TICKETS.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
        },
    });

    const updateStatus = useMutation({
        mutationFn: async ({ id, status }: { id: string; status: TicketStatus }) => {
            const response = await httpClient.put<Ticket>(
                `${API_ENDPOINTS.TICKETS.UPDATE_STATUS(id)}?status=${status}`,
                {}
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
        },
    });

    const assignTicket = useMutation({
        mutationFn: async ({
            id,
            assignedToId,
            assignedToName,
            assignedById,
        }: {
            id: string;
            assignedToId: string;
            assignedToName: string;
            assignedById: string;
        }) => {
            const response = await httpClient.put<Ticket>(
                `${API_ENDPOINTS.TICKETS.ASSIGN(id)}?assignedToId=${assignedToId}&assignedToName=${assignedToName}&assignedById=${assignedById}`,
                {}
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
        },
    });

    const resolveTicket = useMutation({
        mutationFn: async ({
            id,
            data,
            resolvedById,
        }: {
            id: string;
            data: ResolveTicketRequest;
            resolvedById: string;
        }) => {
            const response = await httpClient.post<Ticket>(
                `${API_ENDPOINTS.TICKETS.RESOLVE(id)}?resolvedById=${resolvedById}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
        },
    });

    const deleteTicket = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.TICKETS.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
        },
    });

    const addComment = useMutation({
        mutationFn: async ({ ticketId, data }: { ticketId: string; data: TicketCommentRequest }) => {
            const response = await httpClient.post<TicketComment>(
                API_ENDPOINTS.TICKETS.COMMENTS(ticketId),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['ticket', 'comments'] });
        },
    });

    return {
        createTicket,
        updateTicket,
        updateStatus,
        assignTicket,
        resolveTicket,
        deleteTicket,
        addComment,
        isCreatingTicket: createTicket.isPending,
        isUpdatingTicket: updateTicket.isPending,
        isUpdatingStatus: updateStatus.isPending,
        isAssigningTicket: assignTicket.isPending,
        isResolvingTicket: resolveTicket.isPending,
        isDeletingTicket: deleteTicket.isPending,
        isAddingComment: addComment.isPending,
    };
}

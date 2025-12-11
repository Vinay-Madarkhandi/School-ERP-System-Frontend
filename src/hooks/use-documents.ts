'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import {
    Document,
    LCRequest,
    BonafideRequest,
    IDCardRequest,
    DocumentType,
} from '@/types/document';

export function useDocuments(schoolId: string) {
    return useQuery({
        queryKey: ['documents', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Document[]>(
                `${API_ENDPOINTS.DOCUMENTS.BASE}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useDocument(id: string) {
    return useQuery({
        queryKey: ['document', id],
        queryFn: async () => {
            const response = await httpClient.get<Document>(API_ENDPOINTS.DOCUMENTS.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useStudentDocuments(studentId: string) {
    return useQuery({
        queryKey: ['documents', 'student', studentId],
        queryFn: async () => {
            const response = await httpClient.get<Document[]>(
                API_ENDPOINTS.DOCUMENTS.BY_STUDENT(studentId)
            );
            return response;
        },
        enabled: !!studentId,
    });
}

export function useDocumentsByType(schoolId: string, documentType: DocumentType) {
    return useQuery({
        queryKey: ['documents', 'type', schoolId, documentType],
        queryFn: async () => {
            const response = await httpClient.get<Document[]>(
                `${API_ENDPOINTS.DOCUMENTS.BY_TYPE(documentType)}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId && !!documentType,
    });
}

export function useDocumentMutations() {
    const queryClient = useQueryClient();

    const generateLC = useMutation({
        mutationFn: async ({ data, requestedById }: { data: LCRequest; requestedById: string }) => {
            const response = await httpClient.post<Document>(
                `${API_ENDPOINTS.DOCUMENTS.LC}?requestedById=${requestedById}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['documents'] });
        },
    });

    const generateBonafide = useMutation({
        mutationFn: async ({ data, requestedById }: { data: BonafideRequest; requestedById: string }) => {
            const response = await httpClient.post<Document>(
                `${API_ENDPOINTS.DOCUMENTS.BONAFIDE}?requestedById=${requestedById}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['documents'] });
        },
    });

    const generateIDCard = useMutation({
        mutationFn: async ({ data, requestedById }: { data: IDCardRequest; requestedById: string }) => {
            const response = await httpClient.post<Document>(
                `${API_ENDPOINTS.DOCUMENTS.ID_CARD}?requestedById=${requestedById}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['documents'] });
        },
    });

    const approveDocument = useMutation({
        mutationFn: async ({
            id,
            approvedById,
            approvedByName,
        }: {
            id: string;
            approvedById: string;
            approvedByName: string;
        }) => {
            const response = await httpClient.put<Document>(
                `${API_ENDPOINTS.DOCUMENTS.APPROVE(id)}?approvedById=${approvedById}&approvedByName=${approvedByName}`,
                {}
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['documents'] });
        },
    });

    const issueDocument = useMutation({
        mutationFn: async ({
            id,
            issuedById,
            issuedByName,
        }: {
            id: string;
            issuedById: string;
            issuedByName: string;
        }) => {
            const response = await httpClient.put<Document>(
                `${API_ENDPOINTS.DOCUMENTS.ISSUE(id)}?issuedById=${issuedById}&issuedByName=${issuedByName}`,
                {}
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['documents'] });
        },
    });

    const trackDownload = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.post(API_ENDPOINTS.DOCUMENTS.DOWNLOAD(id), {});
        },
    });

    const deleteDocument = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.DOCUMENTS.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['documents'] });
        },
    });

    return {
        generateLC,
        generateBonafide,
        generateIDCard,
        approveDocument,
        issueDocument,
        trackDownload,
        deleteDocument,
        isGeneratingLC: generateLC.isPending,
        isGeneratingBonafide: generateBonafide.isPending,
        isGeneratingIDCard: generateIDCard.isPending,
        isApprovingDocument: approveDocument.isPending,
        isIssuingDocument: issueDocument.isPending,
        isDeletingDocument: deleteDocument.isPending,
    };
}

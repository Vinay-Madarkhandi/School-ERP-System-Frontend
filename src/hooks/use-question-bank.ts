import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import {
    Question,
    QuestionRequest,
    QuestionCategory,
    QuestionCategoryRequest,
    Paper,
    PaperRequest,
    PaperGenerationRequest,
    AddQuestionToPaperRequest,
    QuestionStatus,
} from '@/types/question-bank';

export const useQuestionCategories = (schoolId: string) => {
    return useQuery({
        queryKey: ['question-categories', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<QuestionCategory[]>(
                `${API_ENDPOINTS.QUESTIONS.CATEGORIES}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
};

export const useQuestions = (schoolId: string, status?: QuestionStatus, page = 0, size = 20) => {
    return useQuery({
        queryKey: ['questions', schoolId, status, page, size],
        queryFn: async () => {
            const params = new URLSearchParams({ schoolId, page: page.toString(), size: size.toString() });
            if (status) params.append('status', status);
            const response = await httpClient.get<any>(`${API_ENDPOINTS.QUESTIONS.BASE}?${params}`);
            return response;
        },
        enabled: !!schoolId,
    });
};

export const useQuestion = (id: string) => {
    return useQuery({
        queryKey: ['question', id],
        queryFn: async () => {
            const response = await httpClient.get<Question>(API_ENDPOINTS.QUESTIONS.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
};

export const useQuestionsBySubject = (schoolId: string, subjectId: string) => {
    return useQuery({
        queryKey: ['questions', 'subject', schoolId, subjectId],
        queryFn: async () => {
            const response = await httpClient.get<Question[]>(
                `${API_ENDPOINTS.QUESTIONS.BY_SUBJECT(subjectId)}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId && !!subjectId,
    });
};

export const useQuestionsByClass = (schoolId: string, classId: string) => {
    return useQuery({
        queryKey: ['questions', 'class', schoolId, classId],
        queryFn: async () => {
            const response = await httpClient.get<Question[]>(
                `${API_ENDPOINTS.QUESTIONS.BY_CLASS(classId)}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId && !!classId,
    });
};

export const useQuestionMutations = () => {
    const queryClient = useQueryClient();

    const createCategory = useMutation({
        mutationFn: async (data: QuestionCategoryRequest) => {
            const response = await httpClient.post<QuestionCategory>(API_ENDPOINTS.QUESTIONS.CREATE_CATEGORY, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['question-categories'] });
        },
    });

    const createQuestion = useMutation({
        mutationFn: async (data: QuestionRequest) => {
            const response = await httpClient.post<Question>(API_ENDPOINTS.QUESTIONS.CREATE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['questions'] });
        },
    });

    const updateQuestion = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: QuestionRequest }) => {
            const response = await httpClient.put<Question>(API_ENDPOINTS.QUESTIONS.UPDATE(id), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['questions'] });
        },
    });

    const reviewQuestion = useMutation({
        mutationFn: async ({ id, approve }: { id: string; approve: boolean }) => {
            const response = await httpClient.post<Question>(
                `${API_ENDPOINTS.QUESTIONS.REVIEW(id)}?approve=${approve}`,
                {}
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['questions'] });
        },
    });

    const deleteQuestion = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.QUESTIONS.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['questions'] });
        },
    });

    return {
        createCategory,
        createQuestion,
        updateQuestion,
        reviewQuestion,
        deleteQuestion,
        isCreatingCategory: createCategory.isPending,
        isCreating: createQuestion.isPending,
        isUpdating: updateQuestion.isPending,
        isReviewing: reviewQuestion.isPending,
        isDeleting: deleteQuestion.isPending,
    };
};

export const usePapers = (schoolId: string, page = 0, size = 20) => {
    return useQuery({
        queryKey: ['papers', schoolId, page, size],
        queryFn: async () => {
            const response = await httpClient.get<any>(
                `${API_ENDPOINTS.PAPERS.BASE}?schoolId=${schoolId}&page=${page}&size=${size}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
};

export const usePaper = (id: string) => {
    return useQuery({
        queryKey: ['paper', id],
        queryFn: async () => {
            const response = await httpClient.get<Paper>(API_ENDPOINTS.PAPERS.BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
};

export const usePapersBySubject = (schoolId: string, subjectId: string) => {
    return useQuery({
        queryKey: ['papers', 'subject', schoolId, subjectId],
        queryFn: async () => {
            const response = await httpClient.get<Paper[]>(
                `${API_ENDPOINTS.PAPERS.BY_SUBJECT(subjectId)}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId && !!subjectId,
    });
};

export const usePaperMutations = () => {
    const queryClient = useQueryClient();

    const createPaper = useMutation({
        mutationFn: async (data: PaperRequest) => {
            const response = await httpClient.post<Paper>(API_ENDPOINTS.PAPERS.CREATE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['papers'] });
        },
    });

    const generatePaper = useMutation({
        mutationFn: async (data: PaperGenerationRequest) => {
            const response = await httpClient.post<Paper>(API_ENDPOINTS.PAPERS.GENERATE, data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['papers'] });
        },
    });

    const addQuestionToPaper = useMutation({
        mutationFn: async ({ paperId, data }: { paperId: string; data: AddQuestionToPaperRequest }) => {
            const response = await httpClient.post<Paper>(API_ENDPOINTS.PAPERS.ADD_QUESTION(paperId), data);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['papers'] });
        },
    });

    const publishPaper = useMutation({
        mutationFn: async (id: string) => {
            const response = await httpClient.post<Paper>(API_ENDPOINTS.PAPERS.PUBLISH(id), {});
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['papers'] });
        },
    });

    const deletePaper = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.PAPERS.DELETE(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['papers'] });
        },
    });

    return {
        createPaper,
        generatePaper,
        addQuestionToPaper,
        publishPaper,
        deletePaper,
        isCreating: createPaper.isPending,
        isGenerating: generatePaper.isPending,
        isAddingQuestion: addQuestionToPaper.isPending,
        isPublishing: publishPaper.isPending,
        isDeleting: deletePaper.isPending,
    };
};

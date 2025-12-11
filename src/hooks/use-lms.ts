'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { Course, CourseRequest, Lesson, Enrollment, EnrollmentRequest } from '@/types/lms';

export function useCourses(schoolId: string) {
    return useQuery({
        queryKey: ['courses', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Course[]>(
                `${API_ENDPOINTS.LMS.COURSES}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useCourse(id: string) {
    return useQuery({
        queryKey: ['course', id],
        queryFn: async () => {
            const response = await httpClient.get<Course>(API_ENDPOINTS.LMS.COURSE_BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useCourseLessons(courseId: string) {
    return useQuery({
        queryKey: ['lessons', courseId],
        queryFn: async () => {
            const response = await httpClient.get<Lesson[]>(
                API_ENDPOINTS.LMS.COURSE_LESSONS(courseId)
            );
            return response;
        },
        enabled: !!courseId,
    });
}

export function useStudentEnrollments(studentId: string) {
    return useQuery({
        queryKey: ['enrollments', studentId],
        queryFn: async () => {
            const response = await httpClient.get<Enrollment[]>(
                API_ENDPOINTS.LMS.STUDENT_ENROLLMENTS(studentId)
            );
            return response;
        },
        enabled: !!studentId,
    });
}

export function useLMSMutations() {
    const queryClient = useQueryClient();

    const createCourse = useMutation({
        mutationFn: async ({
            data,
            createdBy,
            createdByName,
        }: {
            data: CourseRequest;
            createdBy: string;
            createdByName: string;
        }) => {
            const response = await httpClient.post<Course>(
                `${API_ENDPOINTS.LMS.CREATE_COURSE}?createdBy=${createdBy}&createdByName=${createdByName}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courses'] });
        },
    });

    const enrollStudent = useMutation({
        mutationFn: async ({ courseId, data }: { courseId: string; data: EnrollmentRequest }) => {
            const response = await httpClient.post<Enrollment>(
                API_ENDPOINTS.LMS.ENROLL(courseId),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['enrollments'] });
            queryClient.invalidateQueries({ queryKey: ['courses'] });
        },
    });

    return {
        createCourse,
        enrollStudent,
        isCreatingCourse: createCourse.isPending,
        isEnrolling: enrollStudent.isPending,
    };
}

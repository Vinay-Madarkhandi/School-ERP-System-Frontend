export enum CourseStatus {
    DRAFT = 'DRAFT',
    PUBLISHED = 'PUBLISHED',
    ARCHIVED = 'ARCHIVED',
    INACTIVE = 'INACTIVE',
}

export enum CourseLevel {
    BEGINNER = 'BEGINNER',
    INTERMEDIATE = 'INTERMEDIATE',
    ADVANCED = 'ADVANCED',
    ALL_LEVELS = 'ALL_LEVELS',
}

export enum EnrollmentStatus {
    ENROLLED = 'ENROLLED',
    IN_PROGRESS = 'IN_PROGRESS',
    COMPLETED = 'COMPLETED',
    DROPPED = 'DROPPED',
    SUSPENDED = 'SUSPENDED',
}

export enum LessonType {
    VIDEO = 'VIDEO',
    TEXT = 'TEXT',
    QUIZ = 'QUIZ',
    ASSIGNMENT = 'ASSIGNMENT',
    DOCUMENT = 'DOCUMENT',
    INTERACTIVE = 'INTERACTIVE',
    LIVE_SESSION = 'LIVE_SESSION',
}

export interface Course {
    id: string;
    schoolId: string;
    courseCode: string;
    courseName: string;
    description?: string;
    thumbnailUrl?: string;
    instructorId: string;
    instructorName?: string;
    category?: string;
    level: CourseLevel;
    status: CourseStatus;
    durationHours?: number;
    maxStudents?: number;
    enrolledCount: number;
    completionCount: number;
    prerequisites?: string[];
    learningOutcomes?: string[];
    tags?: string[];
    isFeatured: boolean;
    isMandatory: boolean;
    startDate?: string;
    endDate?: string;
    metadata?: Record<string, any>;
    createdBy: string;
    createdByName?: string;
    createdAt: string;
    updatedAt: string;
}

export interface CourseRequest {
    schoolId: string;
    courseCode: string;
    courseName: string;
    description?: string;
    thumbnailUrl?: string;
    instructorId: string;
    instructorName?: string;
    category?: string;
    level?: CourseLevel;
    status?: CourseStatus;
    durationHours?: number;
    maxStudents?: number;
    prerequisites?: string[];
    learningOutcomes?: string[];
    tags?: string[];
    isFeatured?: boolean;
    isMandatory?: boolean;
    startDate?: string;
    endDate?: string;
    metadata?: Record<string, any>;
}

export interface Lesson {
    id: string;
    courseId: string;
    lessonNumber: number;
    lessonTitle: string;
    description?: string;
    lessonType: LessonType;
    content?: string;
    videoUrl?: string;
    documentUrl?: string;
    durationMinutes?: number;
    isMandatory: boolean;
    displayOrder: number;
    resources?: Record<string, any>;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface Enrollment {
    id: string;
    courseId: string;
    studentId: string;
    studentName?: string;
    studentRollNumber?: string;
    className?: string;
    status: EnrollmentStatus;
    enrolledAt: string;
    startedAt?: string;
    completedAt?: string;
    progressPercentage: number;
    lastAccessedAt?: string;
    totalTimeSpentMinutes: number;
    grade?: string;
    score?: number;
    certificateUrl?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface EnrollmentRequest {
    courseId: string;
    studentId: string;
    studentName?: string;
    studentRollNumber?: string;
    className?: string;
}

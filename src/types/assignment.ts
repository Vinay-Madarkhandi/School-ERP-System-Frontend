export enum AssignmentStatus {
    DRAFT = 'DRAFT',
    PUBLISHED = 'PUBLISHED',
    CLOSED = 'CLOSED',
    ARCHIVED = 'ARCHIVED',
}

export enum SubmissionStatus {
    NOT_SUBMITTED = 'NOT_SUBMITTED',
    SUBMITTED = 'SUBMITTED',
    LATE_SUBMITTED = 'LATE_SUBMITTED',
    GRADED = 'GRADED',
    RETURNED = 'RETURNED',
}

export interface Assignment {
    id: string;
    schoolId: string;
    title: string;
    description?: string;
    instructions?: string;
    subjectId?: string;
    subjectName?: string;
    classId?: string;
    className?: string;
    teacherId?: string;
    teacherName?: string;
    academicYear?: string;
    semester?: string;
    totalMarks: number;
    passingMarks?: number;
    assignmentType?: string;
    dueDate?: string;
    publishDate?: string;
    allowLateSubmission?: boolean;
    lateSubmissionPenalty?: number;
    maxFileSizeMb?: number;
    allowedFileTypes?: string[];
    maxFiles?: number;
    attachmentUrls?: string[];
    referenceMaterials?: Record<string, any>;
    rubric?: Record<string, any>;
    status: AssignmentStatus;
    isPublished: boolean;
    publishedAt?: string;
    publishedBy?: string;
    totalSubmissions?: number;
    gradedSubmissions?: number;
    averageMarks?: number;
    metadata?: Record<string, any>;
    createdBy?: string;
    createdAt: string;
    updatedAt: string;
}

export interface AssignmentRequest {
    schoolId: string;
    title: string;
    description?: string;
    instructions?: string;
    subjectId?: string;
    subjectName?: string;
    classId?: string;
    className?: string;
    academicYear?: string;
    semester?: string;
    totalMarks: number;
    passingMarks?: number;
    assignmentType?: string;
    dueDate?: string;
    publishDate?: string;
    allowLateSubmission?: boolean;
    lateSubmissionPenalty?: number;
    maxFileSizeMb?: number;
    allowedFileTypes?: string[];
    maxFiles?: number;
    attachmentUrls?: string[];
    referenceMaterials?: Record<string, any>;
    rubric?: Record<string, any>;
    status?: AssignmentStatus;
}

export interface AssignmentSubmission {
    id: string;
    assignmentId: string;
    studentId: string;
    studentName?: string;
    rollNumber?: string;
    submissionText?: string;
    submissionFiles?: string[];
    fileMetadata?: Record<string, any>;
    submittedAt?: string;
    isLate?: boolean;
    lateByHours?: number;
    status: SubmissionStatus;
    marksObtained?: number;
    totalMarks?: number;
    percentage?: number;
    grade?: string;
    feedback?: string;
    gradedBy?: string;
    gradedAt?: string;
    rubricScores?: Record<string, any>;
    returnedAt?: string;
    resubmissionAllowed?: boolean;
    resubmissionCount?: number;
    previousSubmissionId?: string;
    plagiarismScore?: number;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface SubmissionRequest {
    assignmentId: string;
    studentId: string;
    submissionText?: string;
    submissionFiles?: string[];
    fileMetadata?: Record<string, any>;
}

export interface GradingRequest {
    submissionId: string;
    marksObtained: number;
    feedback?: string;
    rubricScores?: Record<string, any>;
    resubmissionAllowed?: boolean;
}
